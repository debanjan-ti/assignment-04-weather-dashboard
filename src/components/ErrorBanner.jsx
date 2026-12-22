import { useState } from 'react';

function ErrorBanner({ error, onRetry, onSaveApiKey, hasSessionKey, onClearSessionKey }) {
  const [keyDraft, setKeyDraft] = useState('');
  const isKeyIssue =
    error.code === 'MISSING_KEY' || error.code === 'INVALID_KEY';

  const handleKeySubmit = (event) => {
    event.preventDefault();
    if (!keyDraft.trim()) return;
    onSaveApiKey(keyDraft.trim());
    setKeyDraft('');
  };

  return (
    <div className="error-card" role="alert">
      <h2>
        {isKeyIssue ? 'API Key Configuration Needed' : 'Could Not Load Weather'}
      </h2>
      <p className="error-message">{error.message}</p>

      {isKeyIssue ? (
        <div className="key-setup">
          <p className="key-setup-hint">
            Permanent setup: paste your free key from{' '}
            <a
              href="https://openweathermap.org/api"
              target="_blank"
              rel="noreferrer"
            >
              openweathermap.org/api
            </a>{' '}
            into <code>assignment-04/.env</code> as{' '}
            <code>VITE_OWM_API_KEY=...</code> and restart <code>npm.cmd run dev</code>.
          </p>

          <form className="key-form" onSubmit={handleKeySubmit}>
            <label htmlFor="session-api-key" className="sr-only">
              OpenWeatherMap API key
            </label>
            <input
              id="session-api-key"
              type="password"
              placeholder="Or enter API key for this session..."
              value={keyDraft}
              onChange={(event) => setKeyDraft(event.target.value)}
            />
            <button type="submit" className="btn-retry">
              Save Key &amp; Fetch
            </button>
          </form>

          {hasSessionKey && (
            <button
              type="button"
              className="btn-link"
              onClick={onClearSessionKey}
            >
              Clear saved session key
            </button>
          )}
        </div>
      ) : (
        <button type="button" className="btn-retry" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorBanner;
