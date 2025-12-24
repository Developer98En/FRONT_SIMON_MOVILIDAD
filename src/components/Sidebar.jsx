import { NavLink, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
    window.location.reload();
  };

  return (
    <aside style={sidebar}>
      {}
      <div>
        <div style={header}>
          <span style={logo}>🚗</span>
          <h2 style={title}>SIMON IoT</h2>
        </div>

        {}
        <nav style={menu}>
          <MenuItem to="/" label="Dashboard" />

          {role === "ADMIN" && (
            <>
              <MenuItem to="/users" label="Usuarios" />
              <MenuItem to="/devices" label="Dispositivos" />
              <MenuItem to="/sensors" label="Sensores" /> 
            </>
          )}

          <MenuItem to="/alerts" label="Alertas" />
        </nav>
      </div>

      {}
      <button onClick={logout} style={logoutBtn}>
        Cerrar sesión
      </button>
    </aside>
  );
}

function MenuItem({ to, label }) {
  return (
    <NavLink
      to={to}
      style={({ isActive }) => ({
        ...item,
        background: isActive ? "#334155" : "transparent",
        color: isActive ? "#fff" : "#cbd5f5"
      })}
    >
      {label}
    </NavLink>
  );
}

const sidebar = {
  width: 240,
  background: "linear-gradient(180deg, #0f172a, #020617)",
  color: "#fff",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  padding: "20px 16px",
  boxShadow: "4px 0 12px rgba(0,0,0,0.25)"
};

const header = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  marginBottom: 30,
  paddingBottom: 20,
  borderBottom: "1px solid #1e293b"
};

const logo = {
  fontSize: 24
};

const title = {
  fontSize: 18,
  fontWeight: "bold"
};

const menu = {
  display: "flex",
  flexDirection: "column",
  gap: 6
};

const item = {
  padding: "12px 14px",
  borderRadius: 8,
  textDecoration: "none",
  fontWeight: 500,
  transition: "all 0.2s ease"
};

const logoutBtn = {
  marginTop: 20,
  padding: "12px",
  borderRadius: 10,
  border: "none",
  background: "#dc2626",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "background 0.2s ease"
};
