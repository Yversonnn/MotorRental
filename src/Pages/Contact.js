import { Link } from 'react-router-dom';
import { shopLocation } from '../Data/locations';
import EnquiryForm from '../components/EnquiryForm';

function Contact() {
  return (
    <>
      <section className="page-heading">
        <div className="container">
          <p className="eyebrow">Get in touch</p>
          <h1>Let's talk rides.</h1>
          <p>Questions about a rental or a trip? Contact the 2MJ team directly.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6">
              <p className="eyebrow">Call or text</p>
              <h2 className="section-title">Ready when you are.</h2>
              <p className="section-description">
                Ask about available models, current rates, deposits, insurance,
                and identification requirements before making your plans.
              </p>
              <a className="btn btn-accent" href={`tel:${shopLocation.phoneLink}`}>
                {shopLocation.phone}
              </a>
            </div>
            <div className="col-lg-6">
              <div className="info-card h-100">
                <p className="eyebrow">Visit the shop</p>
                <h2 className="h4">{shopLocation.address}</h2>
                <p>{shopLocation.city}, Philippines<br />{shopLocation.hours}</p>
                <p>Hours may change; please confirm before visiting.</p>
                <Link className="text-link" to="/location">View location &rarr;</Link>
              </div>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}

export default Contact;