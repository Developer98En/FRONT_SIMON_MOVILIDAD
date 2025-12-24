import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { createUser, listUsers } from "../services/users";

export default function Users() {
  const role = localStorage.getItem("role");

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER"
  });

  /* ======================
     🔐 GUARD POR ROL
  ====================== */
  if (role !== "ADMIN") {
    return (
      <div style={forbidden}>
        <h2>Acceso denegado</h2>
        <p>Solo los administradores pueden acceder.</p>
      </div>
    );
  }

  /* ======================
     📥 LOAD USERS
  ====================== */
  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    const res = await listUsers();
    setUsers(res.data);
    setLoading(false);
  };

  /* ======================
     ➕ CREATE USER
  ====================== */
  const submit = async (e) => {
    e.preventDefault();
    await createUser(form);
    setForm({ name: "", email: "", password: "", role: "User" });
    loadUsers();
  };

  return (
    <div style={layout}>
      <Sidebar />

      <main style={content}>
        <h2 style={title}>Gestión de Usuarios</h2>

        <div style={grid}>
          {/* ======================
              📝 FORMULARIO
          ====================== */}
          <div style={card}>
            <h3 style={subtitle}>Crear Usuario</h3>

            <form onSubmit={submit} style={formStyle}>
              <label style={labelStyle}>
                Nombre
                <input
                  style={input}
                  value={form.name}
                  onChange={e =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Nombre completo"
                  required
                />
              </label>

              <label style={labelStyle}>
                Email
                <input
                  style={input}
                  type="email"
                  value={form.email}
                  onChange={e =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="correo@empresa.com"
                  required
                />
              </label>

              <label style={labelStyle}>
                Contraseña
                <input
                  style={input}
                  type="password"
                  value={form.password}
                  onChange={e =>
                    setForm({ ...form, password: e.target.value })
                  }
                  placeholder="••••••••"
                  required
                />
              </label>

              <label style={labelStyle}>
                Rol
                <select
                  style={input}
                  value={form.role}
                  onChange={e =>
                    setForm({ ...form, role: e.target.value })
                  }
                >
                  <option value="USER">User</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </label>

              <button type="submit" style={button}>
                Crear Usuario
              </button>
            </form>
          </div>

          {}
          <div style={card}>
            <h3 style={subtitle}>Usuarios Registrados</h3>

            {loading ? (
              <p>Cargando...</p>
            ) : (
              <table style={table}>
                <thead>
                  <tr>
                    <th style={th}>Nombre</th>
                    <th style={th}>Email</th>
                    <th style={th}>Rol</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td style={td}>{u.name}</td>
                      <td style={td}>{u.email}</td>
                      <td style={td}>
                        <span
                          style={
                            u.role === "ADMIN" ? admin : user
                          }
                        >
                          {u.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

const layout = {
  display: "flex",
  height: "100vh"
};

const content = {
  flex: 1,
  padding: 30,
  background: "#f1f5f9",
  overflowY: "auto"
};

const title = {
  fontSize: 24,
  fontWeight: "bold",
  marginBottom: 25
};

const grid = {
  display: "grid",
  gridTemplateColumns: "380px 1fr",
  gap: 24
};

const card = {
  background: "#ffffff",
  padding: 24,
  borderRadius: 14,
  boxShadow: "0 10px 20px rgba(0,0,0,0.08)"
};

const subtitle = {
  fontSize: 18,
  fontWeight: "600",
  marginBottom: 20
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 16
};

const labelStyle = {
  display: "flex",
  flexDirection: "column",
  fontSize: 14,
  fontWeight: 500,
  color: "#334155",
  gap: 6
};

const input = {
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #cbd5f5",
  fontSize: 14,
  outline: "none"
};

const button = {
  marginTop: 10,
  padding: "12px",
  borderRadius: 10,
  border: "none",
  background: "#2563eb",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer"
};

const table = {
  width: "100%",
  borderCollapse: "collapse"
};

const th = {
  textAlign: "left",
  padding: "12px 10px",
  background: "#f8fafc",
  fontSize: 14,
  borderBottom: "2px solid #e2e8f0"
};

const td = {
  padding: "12px 10px",
  borderBottom: "1px solid #e5e7eb",
  fontSize: 14
};

const admin = {
  background: "#fee2e2",
  color: "#b91c1c",
  padding: "4px 10px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: "bold"
};

const user = {
  background: "#e0f2fe",
  color: "#0369a1",
  padding: "4px 10px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: "bold"
};

const forbidden = {
  padding: 60,
  textAlign: "center",
  fontSize: 18,
  color: "#b91c1c"
};
