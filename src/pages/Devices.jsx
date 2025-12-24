import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { createDevice, listDevices, assignDevice } from "../services/devices";
import { listUsers } from "../services/users";

export default function Devices() {
  const role = localStorage.getItem("role");

  const [devices, setDevices] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    realDeviceId: "",
    maskedDeviceId: "",
    vehiclePlate: ""
  });

  const [assignment, setAssignment] = useState({
    userId: "",
    deviceId: ""
  });

  if (role !== "ADMIN") {
    return (
      <div style={forbidden}>
        <h2>Acceso denegado</h2>
        <p>Solo los administradores pueden gestionar dispositivos.</p>
      </div>
    );
  }

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    setLoading(true);
    const [devicesRes, usersRes] = await Promise.all([
      listDevices(),
      listUsers()
    ]);
    setDevices(devicesRes.data);
    setUsers(usersRes.data);
    setLoading(false);
  };

  /* ======================
     ➕ CREATE DEVICE
  ====================== */
  const submit = async (e) => {
    e.preventDefault();

    await createDevice(form);

    setForm({
      realDeviceId: "",
      maskedDeviceId: "",
      vehiclePlate: ""
    });

    loadAll();
  };

  /* ======================
     🔗 ASSIGN DEVICE
  ====================== */
  const submitAssign = async (e) => {
    e.preventDefault();

    if (!assignment.userId || !assignment.deviceId) {
      alert("Selecciona usuario y dispositivo");
      return;
    }

    await assignDevice(assignment.userId, assignment.deviceId);
    alert("Dispositivo asignado correctamente");

    setAssignment({ userId: "", deviceId: "" });
    loadAll();
  };

  return (
    <div style={layout}>
      <Sidebar />

      <main style={content}>
        <h2 style={title}>Gestión de Dispositivos</h2>

        <div style={grid}>
          {/* ======================
              📝 CREATE DEVICE
          ====================== */}
          <div style={card}>
            <h3 style={subtitle}>Registrar Dispositivo</h3>

            <form onSubmit={submit} style={formStyle}>
              <input
                style={input}
                placeholder="IMEI / ID Real"
                value={form.realDeviceId}
                onChange={e =>
                  setForm({ ...form, realDeviceId: e.target.value })
                }
                required
              />
              <input
                style={input}
                placeholder="ID Enmascarado"
                value={form.maskedDeviceId}
                onChange={e =>
                  setForm({ ...form, maskedDeviceId: e.target.value })
                }
                required
              />
              <input
                style={input}
                placeholder="Placa"
                value={form.vehiclePlate}
                onChange={e =>
                  setForm({ ...form, vehiclePlate: e.target.value })
                }
                required
              />

              <button style={button}>Crear Dispositivo</button>
            </form>
          </div>

          {/* ======================
              🔗 ASSIGN DEVICE
          ====================== */}
          <div style={card}>
            <h3 style={subtitle}>Asignar Dispositivo</h3>

            <form onSubmit={submitAssign} style={formStyle}>
              <select
                style={input}
                value={assignment.userId}
                onChange={e =>
                  setAssignment({ ...assignment, userId: e.target.value })
                }
                required
              >
                <option value="">Seleccionar Usuario</option>
                {users.map(u => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.email})
                  </option>
                ))}
              </select>

              <select
                style={input}
                value={assignment.deviceId}
                onChange={e =>
                  setAssignment({ ...assignment, deviceId: e.target.value })
                }
                required
              >
                <option value="">Seleccionar Dispositivo</option>
                {devices
                  .filter(d => !d.userId)
                  .map(d => (
                    <option key={d.id} value={d.id}>
                      {d.maskedDeviceId} - {d.vehiclePlate}
                    </option>
                  ))}
              </select>

              <button style={button}>Asignar</button>
            </form>
          </div>
        </div>

        {/* ======================
            📊 TABLE WITH SCROLL
        ====================== */}
        <div style={{ ...card, marginTop: 30 }}>
          <h3 style={subtitle}>Dispositivos Asignados</h3>

          {loading ? (
            <p>Cargando...</p>
          ) : (
            <div style={tableContainer}>
              <table style={table}>
                <thead>
                  <tr>
                    <th style={th}>Usuario</th>
                    <th style={th}>Dispositivo</th>
                    <th style={th}>Placa</th>
                  </tr>
                </thead>
                <tbody>
                  {devices
                    .filter(d => d.userId)
                    .map(d => {
                      const user = users.find(u => u.id === d.userId);
                      return (
                        <tr key={d.id}>
                          <td style={td}>{user?.name}</td>
                          <td style={td}>{d.maskedDeviceId}</td>
                          <td style={td}>{d.vehiclePlate}</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

/* ======================
   🎨 STYLES
====================== */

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
  gridTemplateColumns: "1fr 1fr",
  gap: 24
};

const card = {
  background: "#fff",
  padding: 24,
  borderRadius: 14,
  boxShadow: "0 10px 20px rgba(0,0,0,0.08)"
};

const subtitle = {
  fontSize: 18,
  fontWeight: 600,
  marginBottom: 20
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 14
};

const input = {
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #cbd5f5",
  fontSize: 14
};

const button = {
  padding: "12px",
  borderRadius: 10,
  background: "#2563eb",
  color: "#fff",
  fontWeight: "bold",
  border: "none",
  cursor: "pointer"
};

/* TABLE + SCROLL */

const tableContainer = {
  maxHeight: "320px",
  overflowY: "auto",
  borderRadius: 10,
  border: "1px solid #e5e7eb"
};

const table = {
  width: "100%",
  borderCollapse: "collapse"
};

const th = {
  padding: 12,
  background: "#f8fafc",
  borderBottom: "2px solid #e2e8f0",
  position: "sticky",
  top: 0,
  zIndex: 1
};

const td = {
  padding: 12,
  borderBottom: "1px solid #e5e7eb"
};

const forbidden = {
  padding: 60,
  textAlign: "center",
  fontSize: 18,
  color: "#b91c1c"
};
