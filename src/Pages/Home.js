import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motorbikes, motorbikeNotice } from '../Data/motorbikes';
import BikeFilter from '../components/BikeFilter';
import Rating from '../components/Rating';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';

function Home() {
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(motorbikes.map((motorbike) => motorbike.category))];
  const visibleMotorbikes = category === 'All'
    ? motorbikes
    : motorbikes.filter((motorbike) => motorbike.category === category);

  return (
    <>
      <section className="hero">
        <div className="container hero-content">
          <p className="eyebrow">Angeles City, Pampanga</p>
          <h1>Find your ride.<br /><span>Own the road.</span></h1>
          <p className="hero-description">
            Explore Angeles City your way with 2MJ Motorbike Rental.
            Find a ride, plan your trip, and get moving.
          </p>
          <Link className="btn btn-accent btn-lg" to="/contact">Ask about a rental</Link>
          <Link className="hero-link" to="/how-it-works">How it works &rarr;</Link>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <p className="eyebrow">Find your ride</p>
          <h2 className="section-title">Choose your two wheels.</h2>
          <p className="section-description">
            From scooters to motorcycles, explore sample models inspired by the 2MJ fleet.
          </p>
          <p className="notice">{motorbikeNotice}</p>
          <p className="notice">Ratings are examples for this activity, not actual customer reviews.</p>
          <BikeFilter categories={categories} selected={category} onSelect={setCategory} />
          <div className="row g-4">
            {visibleMotorbikes.map((motorbike) => (
              <div className="col-sm-6 col-lg-4" key={motorbike.id}>
                <article className="ride-card h-100">
                  <img
                    className="ride-image"
                    src={motorbike.image}
                    alt={motorbike.name}
                    loading="lazy"
                    width="300"
                    height="135"
                  />
                  <p className="eyebrow mb-3">{motorbike.category}</p>
                  <h3 className="h4">{motorbike.name}</h3>
                  <p className="ride-price">
                    ₱{motorbike.dailyRatePhp.toLocaleString('en-PH')} <small>/ day, sample rate</small>
                  </p>
                  <Rating label={motorbike.name} value={motorbike.exampleRating} />
                  <Link className="text-link" to="/contact">Ask about this ride &rarr;</Link>
                </article>
              </div>
            ))}
          </div>
          <p className="notice mb-0">
            Motorbike photos are from the <a href="https://2mjmotorbikerental.com/services/" target="_blank" rel="noopener noreferrer">original 2MJ website</a>.
          </p>
        </div>
      </section>

      <section className="section-padding section-alt">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <p className="eyebrow">Local knowledge, open roads</p>
              <h2 className="section-title">More than a rental.</h2>
              <p className="section-description mb-0">
                2MJ is a local rental business in Balibago, helping visitors find
                transport for their time in Angeles City.
              </p>
            </div>
            <div className="col-lg-5">
              <Link className="btn btn-outline-light" to="/about">Get to know 2MJ</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section-padding">
        <div className="container">
          <Team />
        </div>
      </section>
      <Testimonials />
    </>
  );
}

export default Home;