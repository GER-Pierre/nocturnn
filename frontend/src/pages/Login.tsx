import { useEffect, useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { toast } from "react-hot-toast";
import "../styles/login.css";

function Login() {
  const { setUserId } = useContext(UserContext);
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/ping")
      .then(res => res.json())
      .then(data => setMessage(data.message));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.message === "FIRST_LOGIN") {
        setUserId(data.userId);
        navigate("/reset-password");
      } 
      else if (data.message === "LOGIN_SUCCESS") {
        setUserId(data.userId);
        navigate("/dashboard");
      } 
      else {
        alert(data.message);
      }

    } catch (err) {
      console.error(err);
      alert("Fehler beim Login");
    }
  };

  return (
    <>
      <main>
        <div className="login-container">
          <div className="login-header">
            <div className="logo-icon">🎫</div>
            <h1>Nocturn</h1>
            <p>Welcome back!</p>
          </div>

          <form className="login-form" onSubmit={handleLogin}>
            <div className="login-group">
              <label htmlFor="email">E-Mail</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="your@email.de"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div className="login-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="••••••••"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>

            <div className="login-options">
              <label className="remember-me">
                <input type="checkbox" id="remember" />
                <span>Angemeldet bleiben</span>
              </label>

              <button type="button" className="forgot-password" onClick={() => toast("Bitte wenden Sie sich an Ihre IT-Abteilung.", { icon: "📩" })}>
                  Passwort vergessen?
              </button>

            </div>

            <button type="submit" className="login-button">Login</button>
          </form>

          <div className="features">
            <div className="feature-item">
              <div className="feature-icon">⚡</div>
              <p>Schnell</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🔒</div>
              <p>Sicher</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📱</div>
              <p>All-in-One</p>
            </div>
          </div>
        </div>
      </main>

      <footer>
        <p>{message}</p>
      </footer>
    </>
  );
}

export default Login;
