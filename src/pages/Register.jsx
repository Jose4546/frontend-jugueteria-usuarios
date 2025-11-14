// src/pages/Register.jsx
import React, { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

const strengthColor = (score) => {
  if (score >= 75) return "green";
  if (score >= 40) return "yellow";
  return "red";
};

const calcPasswordScore = (p) => {
  let score = 0;
  if (p.length >= 8) score += 25;
  else score += Math.max(0, (p.length / 8) * 25);
  if (/[a-z]/.test(p)) score += 15;
  if (/[A-Z]/.test(p)) score += 15;
  if (/\d/.test(p)) score += 20;
  if (/[^A-Za-z0-9]/.test(p)) score += 25;
  return Math.min(100, Math.round(score));
};

const Register = () => {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const score = useMemo(() => calcPasswordScore(password), [password]);
  const color = strengthColor(score);

  const rules = {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
    match: password && password === password2,
  };

  const canSubmit =
    rules.length &&
    rules.lowercase &&
    rules.uppercase &&
    rules.number &&
    rules.special &&
    rules.match &&
    accepted &&
    !submitting;

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!canSubmit) {
      alert("Verifica que cumplas todas las condiciones y aceptes los términos.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email, password }),
      });

      const text = await res.text();
      alert(text);
      if (res.ok) navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Error al registrarse");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        {/* Encabezado con logo */}
        <header className="register-header">
          <div className="logo">🧸 JM</div>
          <div>
            <h1>Registro de Cliente</h1>
            <p>Únete al sistema de Juguetería Martínez</p>
          </div>
        </header>

        {/* Contenido principal */}
        <div className="register-content">
          <form onSubmit={handleRegister} className="register-form">
            <h2>Crear una nueva cuenta</h2>
            <p className="form-subtitle">Completa tus datos para comenzar</p>

            <label>Nombre Completo</label>
            <input
              type="text"
              placeholder="Juan Pérez"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />

            <label>Correo Electrónico</label>
            <input
              type="email"
              placeholder="usuario@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Contraseña</label>
            <input
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="strength-row">
              <div className="strength-bar-bg">
                <div
                  className="strength-bar-fill"
                  style={{
                    width: `${score}%`,
                    backgroundColor: color,
                  }}
                ></div>
              </div>
              <div className="strength-label" style={{ color }}>
                {score >= 75 ? "Fuerte" : score >= 40 ? "Media" : "Débil"}
              </div>
            </div>

            <label>Confirmar Contraseña</label>
            <input
              type="password"
              placeholder="********"
              value={password2}
              onChange={(e) => setPassword2(e.target.value)}
              required
            />

            <div className="password-rules">
              <p>Debe cumplir con:</p>
              <ul>
                <li className={rules.length ? "ok" : ""}>
                  {rules.length ? "✔" : "✖"} 8 caracteres mínimo
                </li>
                <li className={rules.lowercase ? "ok" : ""}>
                  {rules.lowercase ? "✔" : "✖"} Letra minúscula
                </li>
                <li className={rules.uppercase ? "ok" : ""}>
                  {rules.uppercase ? "✔" : "✖"} Letra mayúscula
                </li>
                <li className={rules.number ? "ok" : ""}>
                  {rules.number ? "✔" : "✖"} Número
                </li>
                <li className={rules.special ? "ok" : ""}>
                  {rules.special ? "✔" : "✖"} Carácter especial (!@#$%)
                </li>
                <li className={rules.match ? "ok" : ""}>
                  {rules.match ? "✔" : "✖"} Coincidencia de contraseñas
                </li>
              </ul>
            </div>

            <div className="checkbox-container">
              <input
                type="checkbox"
                id="terms"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
                required
              />
              <label htmlFor="terms">
                Acepto los términos y condiciones y la política de privacidad
              </label>
            </div>

            <button
              type="submit"
              className="btn-gradient register-btn"
              disabled={!canSubmit}
            >
              {submitting ? "Registrando..." : "Crear Cuenta"}
            </button>

            <p className="login-link">
              ¿Ya tienes cuenta?{" "}
              <Link to="/login" className="highlight">
                Inicia sesión aquí
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
