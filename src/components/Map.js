function Map() {
  return (
    <div className="mt-4">
      <iframe
        className="location-map"
        title="Map of Fields Avenue, Balibago, Angeles City"
        src="https://maps.google.com/maps?q=Stall%2072%20Fields%20Avenue%20Balibago%20Angeles%20City&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer"
      />
      <p className="notice mb-0">Map location is approximate; confirm the shop location before visiting.</p>
    </div>
  );
}

export default Map;
