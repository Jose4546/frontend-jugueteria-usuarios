import React, { useState } from "react";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:5000/api/auth";


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
        const res = await fetch(`${API_URL}/forgot-password`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
      const data = await res.json();
      setMessage(data.message || "Revisa tu correo.");
    } catch (err) {
      setMessage("Error al enviar la solicitud.");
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
          <h2>Recuperar contraseña</h2>
          <p>Ingresa tu correo registrado para recibir un enlace</p>

          <form onSubmit={handleSubmit} className="login-form">
            <label>Correo Electrónico</label>
            <input
              type="email"
              placeholder="usuario@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Enviando..." : "Enviar enlace"}
            </button>

            {message && <p className="status-message">{message}</p>}

            <p className="register-link">
              <Link to="/login" className="highlight">Volver al inicio</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};
export default ForgotPassword;
