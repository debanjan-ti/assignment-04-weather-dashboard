function LoadingSpinner({ city }) {
  return (
    <div className="state-card" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <h2>Fetching weather data...</h2>
      <p>Loading latest conditions for {city || 'your selected city'}.</p>
    </div>
  );
}

export default LoadingSpinner;
