import { Link } from 'react-router-dom';
import FAQ from '../components/FAQ';

function HowitWorks() {
  return (
    <>
      <section className="page-heading">
        <div className="container">
          <p className="eyebrow">Plan your trip</p>
          <h1>How it works.</h1>
          <p>Three simple steps to start planning your ride.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <article className="info-card h-100">
                <p className="step-number">01</p>
                <h2 className="h4">Choose a ride</h2>
                <p className="mb-0">Browse the sample models on the home page and consider what suits your trip.</p>
              </article>
            </div>
            <div className="col-md-4">
              <article className="info-card h-100">
                <p className="step-number">02</p>
                <h2 className="h4">Contact 2MJ</h2>
                <p className="mb-0">Ask the team about current vehicles, prices, rental requirements, and your travel dates.</p>
              </article>
            </div>
            <div className="col-md-4">
              <article className="info-card h-100">
                <p className="step-number">03</p>
                <h2 className="h4">Confirm your plans</h2>
                <p className="mb-0">Arrange pickup and other details directly with the business before you travel.</p>
              </article>
            </div>
          </div>
          <p className="notice mt-4">This concept website does not accept reservations or payments.</p>
          <Link className="btn btn-accent" to="/contact">Contact 2MJ</Link>
          <FAQ />
        </div>
      </section>
    </>
  );
}

export default HowitWorks;