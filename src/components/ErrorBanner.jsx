import { useState } from 'react';

function ErrorBanner({ error, onRetry, onSaveApiKey, hasSessionKey, onClearSessionKey }) {
  const [keyDraft, setKeyDraft] = useState('');
  const [keyError, setKeyError] = useState('');
  const isKeyIssue =
    error.code === 'MISSING_KEY' || error.code === 'INVALID_KEY';

  const handleKeySubmit = (event) => {
    event.preventDefault();
    const trimmed = keyDraft.trim();
    if (!trimmed) {
      setKeyError('Please paste a valid OpenWeatherMap API key.');
      return;
    }
    setKeyError('');
    onSaveApiKey(trimmed);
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
            into <code>.env</code> as <code>VITE_OWM_API_KEY=...</code> and
            restart <code>npm run dev</code>.
          </p>

          <form className="key-form" onSubmit={handleKeySubmit}>
            <label htmlFor="session-api-key" className="sr-only">
              OpenWeatherMap API key
            </label>
            <input
              id="session-api-key"
              type="password"
              autoComplete="off"
              placeholder="Or enter API key for this session..."
              value={keyDraft}
              onChange={(event) => {
                setKeyDraft(event.target.value);
                if (keyError) setKeyError('');
              }}
            />
            <button type="submit" className="btn-retry">
              Save Key &amp; Fetch
            </button>
          </form>

          {keyError && <p className="key-error-msg">{keyError}</p>}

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
        error.code !== 'EMPTY_CITY' && (
          <button type="button" className="btn-retry" onClick={onRetry}>
            Try Again
          </button>
        )
      )}
    </div>
  );
}

export default ErrorBanner;
