// src/pages/Login.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      console.log("STATUS ->", res.status, data);

      // 🛑 SI EL BACKEND RESPONDE ERROR, DETENER LOGIN
      if (res.status === 403) {
        alert(data.message);
        setLoading(false);
        return;
      }

      if (res.status === 400) {
        alert(data.message);
        setLoading(false);
        return;
      }

      if (!res.ok) {
        alert("Error al iniciar sesión");
        setLoading(false);
        return;
      }

      // 🔐 Guardar datos
      localStorage.setItem("tipo_usuario", data.tipo_usuario);
      localStorage.setItem("email", data.email);

      // 🚀 Redirigir según rol
      if (data.tipo_usuario === "Empleado") {
        navigate("/admin", { replace: true });
        return;
      }

      if (data.tipo_usuario === "Cliente") {
        navigate("/cliente", { replace: true });
        return;
      }

      navigate("/", { replace: true });

    } catch (err) {
      console.error(err);
      alert("Error al conectar con el servidor.");
    }

    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        {/* Panel Izquierdo */}
        <div className="login-left">
          <h1>
            JUGUETERÍA Y <br /> NOVEDADES
          </h1>
          <h2>MARTÍNEZ</h2>
          <div className="line" />
          <p>Sistema de Gestión Integral</p>
          <div className="circles">
            <span className="circle cyan" />
            <span className="circle yellow" />
            <span className="circle orange" />
          </div>
        </div>

        {/* Panel Derecho */}
        <div className="login-right">
          <h2>Iniciar Sesión</h2>
          <p>Introduce tus credenciales para continuar</p>

          <form onSubmit={handleLogin} className="login-form">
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

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? "Iniciando..." : "Entrar"}
            </button>
<button
  onClick={() => window.location.href = "http://localhost:5000/api/auth/google"}
  className="google-btn"
>
  <img
    src="https://developers.google.com/identity/images/g-logo.png"
    alt="Google logo"
    style={{ width: "20px", marginRight: "10px" }}
  />
  Iniciar sesión con Google
</button>

            <p className="recover-link" style={{ marginTop: "12px" }}>
              <Link to="/forgot-password" className="highlight">
                ¿Olvidaste tu contraseña?
              </Link>
            </p>


            <p className="register-link">
              ¿No tienes cuenta?{" "}
              <Link to="/register" className="highlight">
                Regístrate aquí
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
