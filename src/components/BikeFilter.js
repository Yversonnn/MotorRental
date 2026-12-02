function BikeFilter({ categories, selected, onSelect }) {
  return (
    <div className="d-flex flex-wrap gap-2 mb-4" role="group" aria-label="Filter motorbikes by category">
      {categories.map((category) => (
        <button
          className={`btn ${selected === category ? 'btn-accent' : 'btn-outline-light'}`}
          type="button"
          key={category}
          aria-pressed={selected === category}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default BikeFilter;
