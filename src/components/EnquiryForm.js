import { useState } from 'react';
import { motorbikes } from '../Data/motorbikes';

function EnquiryForm() {
  const [preview, setPreview] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setPreview({
      name: formData.get('name').trim(),
      motorbike: formData.get('motorbike'),
      date: formData.get('date'),
      message: formData.get('message').trim(),
    });
  }

  return (
    <section className="info-card mt-5">
      <p className="eyebrow">Try the form</p>
      <h2 className="h4">Rental enquiry preview</h2>
      <p>This is a frontend demo. Nothing is sent or saved; contact 2MJ directly to make an enquiry.</p>
      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label" htmlFor="enquiry-name">Name</label>
            <input className="form-control" id="enquiry-name" name="name" required maxLength="100" />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="enquiry-bike">Motorbike</label>
            <select className="form-select" id="enquiry-bike" name="motorbike" required defaultValue="">
              <option value="" disabled>Select a sample model</option>
              {motorbikes.map((motorbike) => <option key={motorbike.id} value={motorbike.name}>{motorbike.name}</option>)}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="enquiry-date">Preferred date</label>
            <input className="form-control" id="enquiry-date" name="date" type="date" required />
          </div>
          <div className="col-12">
            <label className="form-label" htmlFor="enquiry-message">Questions (optional)</label>
            <textarea className="form-control" id="enquiry-message" name="message" rows="3" maxLength="500" />
          </div>
        </div>
        <button className="btn btn-accent mt-3" type="submit">Preview enquiry</button>
      </form>
      {preview && (
        <div className="mt-4" role="status">
          <h3 className="h5">Preview only &mdash; not sent</h3>
          <p className="mb-1">Name: {preview.name}</p>
          <p className="mb-1">Motorbike: {preview.motorbike}</p>
          <p className="mb-1">Preferred date: {preview.date}</p>
          {preview.message && <p className="mb-0">Questions: {preview.message}</p>}
        </div>
      )}
    </section>
  );
}

export default EnquiryForm;
