import { testimonials } from '../Data/testimonials';

function Testimonials() {
  return (
    <section className="section-padding">
      <div className="container">
        <p className="eyebrow">Sample feedback</p>
        <h2 className="section-title">What riders could say.</h2>
        <p className="notice">These testimonials and names are fictional examples, not real customer reviews.</p>
        <div className="row g-4">
          {testimonials.map((testimonial) => (
            <div className="col-md-4" key={testimonial.id}>
              <blockquote className="info-card h-100 mb-0">
                <p>&ldquo;{testimonial.message}&rdquo;</p>
                <footer>{testimonial.name} &mdash; </footer>
              </blockquote>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
