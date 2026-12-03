function Rating({ label, value }) {
  return (
    <div className="rating">
      <p className="rating-value">
        <span>Example rating:</span>{' '}
        <span
          aria-label={`Example rating for ${label}: ${value} out of 5`}
          className="rating-stars"
          role="img"
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <span aria-hidden="true" key={star}>{star <= value ? '★' : '☆'}</span>
          ))}
        </span>{' '}
        <span>{value}/5</span>
      </p>
    </div>
  );
}

export default Rating;