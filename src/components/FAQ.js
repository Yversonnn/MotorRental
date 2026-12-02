import { faqs } from '../Data/faqs';

function FAQ() {
  return (
    <section className="mt-5">
      <p className="eyebrow">Before you ride</p>
      <h2 className="section-title">Rental questions.</h2>
      <p className="section-description">
        Requirements and policies can change. Confirm the details with 2MJ before renting.
      </p>
      {faqs.map((faq) => (
        <details className="info-card mb-3" key={faq.question}>
          <summary className="fw-bold">{faq.question}</summary>
          <p className="mt-3 mb-0">{faq.answer}</p>
        </details>
      ))}
    </section>
  );
}

export default FAQ;
