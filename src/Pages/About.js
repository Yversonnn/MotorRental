import { Link } from 'react-router-dom';
import Team from '../components/Team';

function About() {
  return (
    <>
      <section className="page-heading">
        <div className="container">
          <p className="eyebrow">Our story</p>
          <h1>Meet 2MJ.</h1>
          <p>Local people helping you get around Angeles City.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-5">
              <p className="eyebrow">Who we are</p>
              <h2 className="section-title">Ready for the road.</h2>
            </div>
            <div className="col-lg-7">
              <p className="section-description">
                2MJ Motorbike Rental is a vehicle rental business in Balibago,
                Angeles City. Founded by Jay Perez, the business offers motorbike
                and scooter rentals, along with other transport services.
              </p>
              <p className="section-description">
                Whether you are visiting for a short trip or staying longer,
                the team can help you ask the right questions before setting off.
              </p>
              <Link className="text-link" to="/contact">Talk to the team &rarr;</Link>
            </div>
          </div>
          <div className="team-section">
            <Team />
          </div>
        </div>
      </section>
    </>
  );
}

export default About;