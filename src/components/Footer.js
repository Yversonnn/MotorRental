import { Link } from 'react-router-dom';
import { navigationLinks } from '../Data/navigation';
import { shopLocation } from '../Data/locations';

function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-md-4">
            <h2 className="h4 fw-bold">2MJ Motorbike Rental</h2>
            <p className="text-white-50 mb-0">
              Motorbike rentals and transport services in Angeles City.
            </p>
          </div>

          <div className="col-6 col-md-2">
            <h2 className="h6 fw-bold">Quick Links</h2>
            <ul className="list-unstyled mb-0">
              {navigationLinks.map((link) => (
                <li className="mb-2" key={link.path}>
                  <Link className="text-white-50" to={link.path}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-md-3">
            <h2 className="h6 fw-bold">Visit Us</h2>
            <p className="text-white-50 mb-2">
              {shopLocation.address}<br />
              {shopLocation.city}
            </p>
            <p className="text-white-50 mb-0">{shopLocation.hours}</p>
          </div>

          <div className="col-md-3">
            <h2 className="h6 fw-bold">Contact Us</h2>
            <a className="text-white-50" href={`tel:${shopLocation.phoneLink}`}>
              {shopLocation.phone}
            </a>
            <p className="text-white-50 mt-2 mb-0">
              Please confirm hours and availability before visiting.
            </p>
          </div>
        </div>

        <div className="border-top border-secondary mt-4 pt-4 d-flex flex-column flex-md-row justify-content-between gap-2">
          <small className="text-white-50">
            &copy; {new Date().getFullYear()} 2MJ Motorbike Rental. Redesign concept.
          </small>
          <a
            className="text-white-50 small"
            href="https://2mjmotorbikerental.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Original Website
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;