import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './login_signup.css';
import { apiRequest, saveStoredAuth } from '../../api';

const Login_signup = ({ onAuth }) => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const switchMode = (mode) => {
    setIsLoginMode(mode === 'login');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      if (isLoginMode) {
        const data = await apiRequest('/login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        });

        const auth = saveStoredAuth(data);
        onAuth(auth);
        navigate('/');
        return;
      }

      if (password !== confirmPass) {
        setError('De wachtwoorden komen niet overeen.');
        return;
      }

      const data = await apiRequest('/register', {
        method: 'POST',
        body: JSON.stringify({
          name,
          email,
          password,
          password_confirmation: confirmPass,
        }),
      });

      const auth = saveStoredAuth(data);
      onAuth(auth);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-shell" aria-label="Inloggen en registreren">
        <aside className="auth-panel">
          <p className="auth-kicker">MovieReview</p>
          <h1>{isLoginMode ? 'Welkom terug' : 'Word lid van de kijklijst'}</h1>
          <p>
            {isLoginMode
              ? 'Log in om films te beoordelen, recensies te schrijven en je reacties te beheren.'
              : 'Maak een account aan en begin met het plaatsen van je eigen filmrecensies.'}
          </p>
          <div className="auth-stats" aria-label="Hoogtepunten van de applicatie">
            <span>Recensies</span>
            <span>Beoordelingen</span>
            <span>Trailers</span>
          </div>
        </aside>

        <div className="form-container">
          <div className="form-header">
            <span className="form-eyebrow">
              {isLoginMode ? 'Account toegang' : 'Nieuw account'}
            </span>
            <h2>{isLoginMode ? 'Inloggen' : 'Registreren'}</h2>
            <p>
              {isLoginMode
                ? 'Gebruik je e-mailadres en wachtwoord om verder te gaan.'
                : 'Vul je gegevens in en start met beoordelen.'}
            </p>
          </div>

          <div className="form-toggle" role="tablist" aria-label="Account modus">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`toggle-btn ${isLoginMode ? 'active' : ''}`}
              aria-pressed={isLoginMode}
            >
              Inloggen
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`toggle-btn ${!isLoginMode ? 'active' : ''}`}
              aria-pressed={!isLoginMode}
            >
              Registreren
            </button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            {!isLoginMode && (
              <label className="field-group">
                <span>Naam</span>
                <input
                  type="text"
                  placeholder="Je volledige naam"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>
            )}

            <label className="field-group">
              <span>E-mail</span>
              <input
                type="email"
                placeholder="jij@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label className="field-group">
              <span>Wachtwoord</span>
              <input
                type="password"
                placeholder="Minimaal 6 tekens"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />
            </label>

            {!isLoginMode && (
              <label className="field-group">
                <span>Bevestig wachtwoord</span>
                <input
                  type="password"
                  placeholder="Herhaal je wachtwoord"
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  minLength={6}
                  required
                />
              </label>
            )}

            {isLoginMode && (
              <p className="form-note">
                Tip: testgebruikers gebruiken het wachtwoord <strong>password</strong>.
              </p>
            )}

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Even geduld...' : isLoginMode ? 'Inloggen' : 'Account aanmaken'}
            </button>

            <p className="switch-text">
              {isLoginMode ? 'Nog geen account?' : 'Heb je al een account?'}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  switchMode(isLoginMode ? 'signup' : 'login');
                }}
              >
                {isLoginMode ? ' Registreer nu' : ' Inloggen'}
              </a>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Login_signup;
