import { shopLocation } from '../Data/locations';
import Map from '../components/Map';

function Location() {
  return (
    <>
      <section className="page-heading">
        <div className="container">
          <p className="eyebrow">Find us</p>
          <h1>See you in Angeles City.</h1>
          <p>Visit 2MJ in Balibago, Pampanga.</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="info-card h-100">
                <p className="eyebrow">Shop address</p>
                <h2 className="h4">{shopLocation.address}</h2>
                <p>{shopLocation.city}, Philippines</p>
                <a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Stall+72+Fields+Avenue+Balibago+Angeles+City" target="_blank" rel="noopener noreferrer">
                  Find on Google Maps &nearr;
                </a>
              </div>
            </div>
            <div className="col-md-6">
              <div className="info-card h-100">
                <p className="eyebrow">Opening hours</p>
                <h2 className="h4">{shopLocation.hours}</h2>
                <p>Hours may change. Please call before visiting.</p>
                <a className="text-link" href={`tel:${shopLocation.phoneLink}`}>{shopLocation.phone}</a>
              </div>
            </div>
            <Map />
          </div>
        </div>
      </section>
    </>
  );
}

export default Location;