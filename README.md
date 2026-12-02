# 2MJ Motorbike Rental redesign

This is an independent frontend concept for [2MJ Motorbike Rental](https://2mjmotorbikerental.com/), not its official website. It uses React, JavaScript, Bootstrap classes, and the Bootswatch Flatly theme. Components are written for this project; Bootstrap's JavaScript components are not used.

## About the business

2MJ is a vehicle rental business in Balibago, Angeles City, Pampanga. Its [about page](https://2mjmotorbikerental.com/about-us/) identifies Jay Perez as the owner and founder. Its [services page](https://2mjmotorbikerental.com/services/) lists motorbikes, scooters, other vehicle rentals, and airport transfers. Its [contact page](https://2mjmotorbikerental.com/contact/) lists its address, hours, and phone number.

The original home page relies heavily on a carousel, while rental details and contact information are spread across longer pages. This redesign brings a concise introduction, sample models, and contact information into a clearer mobile-friendly layout.

## Pages

This is a single-page application using hash routes, so navigation between pages does not reload the site:

| Route | Page |
| --- | --- |
| `#/` | Introduction and sample motorbike models |
| `#/about` | Business background and team |
| `#/how-it-works` | Steps for enquiring about a rental |
| `#/location` | Address, hours, and map link |
| `#/contact` | Phone number and rental enquiry guidance |

Unknown routes show the home page.

## Data and assets

The files in `src/Data` contain navigation links, shop contact details, sample motorbikes, and team information. Models and team details are based on the client's pages linked above. **All displayed prices are dummy values**, not current rates; models, availability, contact details, and staff information should be confirmed with 2MJ. The site does not accept reservations or payments.

Testimonials are fictional examples, not customer reviews. The enquiry form only previews entered details in the browser; it does not send or save them. The embedded map requires an internet connection and its location should be confirmed with the business.

The landing page photo is an illustrative [Unsplash photograph](https://images.unsplash.com/photo-1558981806-ec527fa84c39), not a photo of the 2MJ fleet. See the [Unsplash license](https://unsplash.com/license).

Motorbike images are linked from the [original 2MJ services page](https://2mjmotorbikerental.com/services/); they require an internet connection and remain subject to the owner's rights. Obtain permission before publishing the redesign.

Jay's photo was supplied for this project. The other team photos are linked from the [original 2MJ about page](https://2mjmotorbikerental.com/about-us/) and may be outdated. Obtain the necessary permission to use them before publishing.

## Run on Windows or macOS

Install Git and Node.js 20 or newer (Node.js 22 LTS is recommended). In PowerShell on Windows or Terminal on macOS:

```sh
git clone https://github.com/Yversonnn/MotorRental.git
cd MotorRental
npm ci
npm start
```

Open the URL printed in the terminal, usually `http://localhost:3000`. Press `Ctrl+C` to stop the server.

To run tests and create a production build:

```sh
npm test -- --watchAll=false
npm run build
```

The output is in `build/`. Hash routes work on static hosting without server rewrite rules.

## Project structure

- `src/Pages/`: the five page screens.
- `src/components/`: reusable header, navigation, and footer.
- `src/Data/`: sample and business information used by the pages.
- `src/App.js`: routing and shared layout.
- `src/App.css`: custom responsive styling.
