import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { toast } from "react-hot-toast";
import "../styles/login.css";

const ResetPassword = () => {
  const { userId } = useContext(UserContext);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault(); // Page-Reload verhindern

    if (newPassword !== confirmPassword) {
      toast.error("Passwörter stimmen nicht überein!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, newPassword }),
      });

      const data = await res.json();

      if (data.message === "PASSWORD_RESET_SUCCESS") {
        toast.success("Passwort erfolgreich geändert!");
        navigate("/dashboard");
      } else {
        toast.error(data.message || "Fehler beim Zurücksetzen");
      }
    } catch (err) {
      console.error(err);
      toast.error("Fehler beim Zurücksetzen des Passworts");
    }
  };

  return (
    <>
      <main>
        <div className="login-container">
          <div className="login-header">
            <div className="logo-icon">🎫</div>
            <h1>Nocturn</h1>
            <p>Reset password</p>
          </div>

          <form className="login-form" onSubmit={handleReset}>
            <div className="login-group">
              <input
                type="password"
                placeholder="Neues Passwort"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                required
              />
            </div>
            <div className="login-group">
              <input
                type="password"
                placeholder="Passwort bestätigen"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-button">Change password</button>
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
    </>
  );
};

export default ResetPassword;
