import React from "react";
import "./Cliente.css";

const Cliente = () => {
  const compras = [
    {
      id: 101,
      producto: "Pelota de Playa Inflable",
      fecha: "10 de Octubre, 2025",
      total: 120,
      estado: "Entregado",
      color: "morado",
    },
    {
      id: 102,
      producto: "Carrito Hot Wheels",
      fecha: "22 de Octubre, 2025",
      total: 95,
      estado: "En proceso",
      color: "rosa",
    },
    {
      id: 103,
      producto: "Muñeca Barbie Fashionista",
      fecha: "5 de Noviembre, 2025",
      total: 340,
      estado: "Pendiente de pago",
      color: "naranja",
    },
  ];

  return (
    <div className="cliente-page">
      {/* HEADER */}
      <header className="cliente-header">
        <div className="header-left">
          <div className="logo">JM</div>
          <div>
            <h1>Panel del Cliente</h1>
            <p>Bienvenido a tu espacio personal en Juguetería Martínez 🎁</p>
          </div>
        </div>
        <button className="btn-white">Cerrar Sesión</button>
      </header>

      {/* INFO RÁPIDA */}
      <section className="stats">
        <div className="stat-card purple">
          <div className="stat-header">
            <div className="icon">🧾</div>
            <span>Historial</span>
          </div>
          <h3>3 compras</h3>
          <p>Registradas este mes</p>
        </div>

        <div className="stat-card pink">
          <div className="stat-header">
            <div className="icon">💳</div>
            <span>Pagos</span>
          </div>
          <h3>$555</h3>
          <p>Total abonado</p>
        </div>

        <div className="stat-card cyan">
          <div className="stat-header">
            <div className="icon">⭐</div>
            <span>Beneficios</span>
          </div>
          <h3>+10%</h3>
          <p>Descuento acumulado</p>
        </div>
      </section>

      {/* COMPRAS RECIENTES */}
      <section className="compras">
        <h2>🛍️ Tus Compras Recientes</h2>

        {compras.map((c) => (
          <div
            key={c.id}
            className={`compra-card ${c.color === "naranja" ? "alerta" : ""}`}
          >
            <div className="compra-info">
              <div className={`thumb ${c.color}`}></div>
              <div>
                <h3>{c.producto}</h3>
                <p>Fecha: {c.fecha}</p>
                <div className="tags">
                  <span className="tag purple">Compra #{c.id}</span>
                  <span
                    className={`tag ${
                      c.estado === "Entregado"
                        ? "green"
                        : c.estado === "Pendiente de pago"
                        ? "yellow"
                        : "blue"
                    }`}
                  >
                    {c.estado}
                  </span>
                </div>
              </div>
            </div>

            <div className="compra-precio">
              <p className="precio">${c.total.toFixed(2)}</p>
              <p className="sub">Total</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Cliente;
