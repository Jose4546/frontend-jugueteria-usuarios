// src/pages/AdminPanel.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import UsuariosAdmin from "../components/UsuariosAdmin";

function AdminPanel() {
  const [activeCategory, setActiveCategory] = useState(null);
  const navigate = useNavigate();

  const handleNavigation = (category, route) => {
    setActiveCategory(category);
    navigate(route);
  };

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>🧸 Juguetería Martínez</h2>
        <nav style={styles.nav}>
          {[
            { name: "Dashboard", route: "/admin" },
            { name: "Productos", route: "/inventario" },
            { name: "Ventas", route: "/historial-ventas" },
            { name: "Inventario", route: "/inventario" },
            { name: "Apartados", route: "/apartados" }, // ✅ redirige al componente Apartados.jsx
            { name: "Clientes", route: "/clientes" },
            { name: "Reportes", route: "/reportes" },
          ].map((item) => (
            <button
              key={item.name}
              style={{
                ...styles.navButton,
                backgroundColor:
                  activeCategory === item.name ? "#fff" : "transparent",
                color: activeCategory === item.name ? "#F93B9A" : "#fff",
              }}
              onClick={() => handleNavigation(item.name, item.route)}
            >
              {item.name}
            </button>
          ))}
        </nav>
        <div style={styles.logoutSection}>
          <button
            style={styles.logoutButton}
            onClick={() => navigate("/login")}
          >
            🚪 Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Contenido principal */}
      <main style={styles.main}>
        <header style={styles.header}>
          <h1 style={styles.headerTitle}>Dashboard</h1>
          <p style={styles.headerSubtitle}>Resumen general del negocio</p>
        </header>

        {/* Tarjetas superiores */}
        <section style={styles.stats}>
          <div style={{ ...styles.card, backgroundColor: "#F93B9A" }}>
            <h3 style={styles.cardTitle}>$45,230</h3>
            <p style={styles.cardText}>Ventas del Mes</p>
          </div>
          <div style={{ ...styles.card, backgroundColor: "#22B8F0" }}>
            <h3 style={styles.cardTitle}>342</h3>
            <p style={styles.cardText}>Productos Vendidos</p>
          </div>
          <div style={{ ...styles.card, backgroundColor: "#F9A825" }}>
            <h3 style={styles.cardTitle}>927</h3>
            <p style={styles.cardText}>Productos en Stock</p>
          </div>
          <div style={{ ...styles.card, backgroundColor: "#7B61FF" }}>
            <h3 style={styles.cardTitle}>1,245</h3>
            <p style={styles.cardText}>Clientes Registrados</p>
          </div>
        </section>

        {/* Secciones inferiores */}
        <div style={styles.grid}>
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Productos Más Vendidos</h2>
            <div style={styles.list}>
              <p>LEGO Classic - 87 unidades - $12,450</p>
              <p>Barbie Dreamhouse - 64 unidades - $9,280</p>
              <p>Hot Wheels Set - 52 unidades - $7,150</p>
            </div>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Ventas Recientes</h2>
            <div style={styles.list}>
              <p>Venta #1234 - María González - $450.00 - hace 12 min</p>
              <p>Venta #1233 - Juan Pérez - $1,200.00 - hace 30 min</p>
              <p>Venta #1232 - Ana Martínez - $780.00 - hace 55 min</p>
            </div>
          </section>
        </div>

        <UsuariosAdmin />
      </main>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "Poppins, sans-serif",
    backgroundColor: "#F5F6FA",
  },
  sidebar: {
    width: "240px",
    background: "linear-gradient(180deg, #F93B9A 0%, #F75BB3 100%)",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "25px 15px",
  },
  logo: {
    fontSize: "18px",
    fontWeight: "600",
    textAlign: "center",
    marginBottom: "30px",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  navButton: {
    backgroundColor: "transparent",
    border: "none",
    color: "#fff",
    textAlign: "left",
    padding: "10px 15px",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "0.3s",
  },
  logoutSection: {
    textAlign: "center",
    marginTop: "auto",
  },
  logoutButton: {
    backgroundColor: "#fff",
    color: "#F93B9A",
    border: "none",
    borderRadius: "8px",
    padding: "8px 12px",
    cursor: "pointer",
    fontWeight: "600",
  },
  main: {
    flex: 1,
    padding: "25px 40px",
    overflowY: "auto",
  },
  header: {
    marginBottom: "20px",
  },
  headerTitle: {
    fontSize: "26px",
    color: "#333",
    marginBottom: "5px",
  },
  headerSubtitle: {
    color: "#777",
    fontSize: "15px",
  },
  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "30px",
  },
  card: {
    borderRadius: "12px",
    color: "#fff",
    padding: "20px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  cardTitle: {
    fontSize: "22px",
    marginBottom: "5px",
  },
  cardText: {
    fontSize: "14px",
    opacity: "0.9",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  section: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
  },
  sectionTitle: {
    color: "#F93B9A",
    fontSize: "18px",
    marginBottom: "15px",
  },
  list: {
    color: "#444",
    lineHeight: "1.8",
    fontSize: "14px",
  },
};

export default AdminPanel;

