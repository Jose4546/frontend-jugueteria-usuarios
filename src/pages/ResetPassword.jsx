import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";

const ResetPassword = () => {
  const [params] = useSearchParams();
  const token = params.get("token"); // <-- AHORA SÍ TOMA EL TOKEN

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:5000/api/auth";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (password !== confirm) {
      return setMessage("Las contraseñas no coinciden.");
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      const data = await res.json();
      setMessage(data.message);
    } catch (err) {
      setMessage("Error al actualizar la contraseña.");
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <div className="login-left">
          <h1>JUGUETERÍA Y</h1>
          <h2>NOVEDADES MARTÍNEZ</h2>
          <p>Sistema de Gestión Integral</p>
        </div>

        <div className="login-right">
          <h2>Restablecer contraseña</h2>
          <p>Ingresa tu nueva contraseña</p>

          {!token ? (
            <p style={{ color: "red" }}>❌ Token inválido o faltante.</p>
          ) : (
            <form onSubmit={handleSubmit} className="login-form">
              <label>Nueva Contraseña</label>
              <input
                type="password"
                placeholder="********"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <label>Confirmar Contraseña</label>
              <input
                type="password"
                placeholder="********"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />

              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? "Actualizando..." : "Actualizar contraseña"}
              </button>

              {message && <p className="status-message">{message}</p>}

              <p className="register-link">
                <Link to="/login" className="highlight">Volver al inicio</Link>
              </p>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};

export default ResetPassword;
