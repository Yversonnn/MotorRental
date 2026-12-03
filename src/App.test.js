import { fireEvent, render, screen, within } from '@testing-library/react';
import Footer from './components/Footer';
import Header from './components/Header';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';

jest.mock('react-router-dom', () => ({
  Link: ({ to, children, ...props }) => (
    <a href={to} {...props}>{children}</a>
  ),
}));

test('home shows sample rides with a price disclaimer', () => {
  render(<Home />);
  expect(screen.getByRole('heading', { name: /find your ride/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Honda Wave 125' })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Honda Wave 125' })).toHaveAttribute('src', expect.stringContaining('Honda-Wave-125'));
  expect(screen.getByText(/sample rates only/i)).toBeInTheDocument();
});

test('filters motorbikes by category and restores the full list', () => {
  render(<Home />);
  fireEvent.click(screen.getByRole('button', { name: 'Scooter' }));
  expect(screen.getByRole('heading', { name: 'Yamaha Nouvo Z' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Honda Wave 125' })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'All' }));
  expect(screen.getByRole('heading', { name: 'Honda Wave 125' })).toBeInTheDocument();
});

test('each motorbike displays its own fixed example rating', () => {
  render(<Home />);
  expect(screen.getByRole('img', { name: 'Example rating for Honda XRM 125: 4 out of 5' })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Example rating for Honda Wave 125: 5 out of 5' })).toBeInTheDocument();

  expect(screen.getByText(/ratings are examples for this activity/i)).toBeInTheDocument();
});

test('enquiry form previews details without sending them', () => {
  render(<Contact />);
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Alex' } });
  fireEvent.change(screen.getByLabelText('Motorbike'), { target: { value: 'Honda Wave 125' } });
  fireEvent.change(screen.getByLabelText('Preferred date'), { target: { value: '2027-01-15' } });
  fireEvent.click(screen.getByRole('button', { name: 'Preview enquiry' }));
  const preview = screen.getByRole('status');
  expect(within(preview).getByText(/preview only.*not sent/i)).toBeInTheDocument();
  expect(within(preview).getByText('Motorbike: Honda Wave 125')).toBeInTheDocument();
});

test('about and contact pages show business details', () => {
  const { unmount } = render(<About />);
  expect(screen.getByRole('heading', { name: 'Jay Perez' })).toBeInTheDocument();
  expect(screen.getByText(/Chief Happiness Officer/)).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Michelle' })).toHaveAttribute('src', expect.stringContaining('yes_Car_Rental'));
  expect(screen.getByRole('img', { name: 'Jay Perez' })).toHaveAttribute('src', '/images/jay-perez.png');
  unmount();
  render(<Contact />);
  expect(screen.getByRole('link', { name: '+63 917 801 9617' })).toHaveAttribute('href', 'tel:+639178019617');
  expect(screen.getByRole('link', { name: /view location/i })).toHaveAttribute('href', '/location');
});

test('footer links to the planned pages and provides contact details', () => {
  render(<Footer />);

  expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
  expect(screen.getByRole('link', { name: '+63 917 801 9617' })).toHaveAttribute('href', 'tel:+639178019617');
  expect(screen.getByRole('link', { name: 'Original Website' })).toHaveAttribute('href', 'https://2mjmotorbikerental.com/');
});

test('header menu opens and closes when a navigation link is selected', () => {
  render(<Header />);
  const toggle = screen.getByRole('button', { name: 'Toggle navigation' });
  const navigation = screen.getByRole('navigation', { name: 'Main navigation' });

  expect(within(navigation).getByRole('link', { name: '2MJ Motorbike Rental' }).querySelector('img')).toHaveAttribute('src', '/images/logo.png');
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(within(navigation).getByRole('link', { name: 'About' }));
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
});
