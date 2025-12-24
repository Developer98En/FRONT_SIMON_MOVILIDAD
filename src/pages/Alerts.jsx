import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { listAlertsByDevice, resolveAlert } from "../services/alerts";
import { listDevices } from "../services/devices";

export default function Alerts() {
  const [devices, setDevices] = useState([]);
  const [deviceId, setDeviceId] = useState("");
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadDevices();
  }, []);

  const loadDevices = async () => {
    const res = await listDevices();
    setDevices(res.data);
  };

  const loadAlerts = async (id) => {
    setLoading(true);
    const res = await listAlertsByDevice(id);
    setAlerts(res.data);
    setLoading(false);
  };

  const handleChange = (e) => {
    const id = e.target.value;
    setDeviceId(id);

    if (id) {
      loadAlerts(id);
    } else {
      setAlerts([]);
    }
  };

  const handleResolve = async (alertId) => {
    await resolveAlert(alertId);

    setAlerts(prev =>
      prev.map(a =>
        a.id === alertId ? { ...a, resolved: true } : a
      )
    );
  };

  return (
    <div style={layout}>
      <Sidebar />

      <main style={content}>
        <h2 style={title}>Alertas por Dispositivo</h2>

        {/* SELECT DEVICE */}
        <div style={{ ...card, marginBottom: 20 }}>
          <h3 style={subtitle}>Seleccionar Dispositivo</h3>

          <select style={input} value={deviceId} onChange={handleChange}>
            <option value="">-- Selecciona un dispositivo --</option>
            {devices.map(d => (
              <option key={d.id} value={d.id}>
                {d.maskedDeviceId} - {d.vehiclePlate}
              </option>
            ))}
          </select>
        </div>

        {}
        <div style={card}>
          <h3 style={subtitle}>Alertas</h3>

          {loading ? (
            <p>Cargando alertas...</p>
          ) : alerts.length === 0 ? (
            <p style={empty}>No hay alertas para este dispositivo</p>
          ) : (
            <div style={tableWrapper}>
              <table style={table}>
                <thead>
                  <tr>
                    <th style={th}>Mensaje</th>
                    <th style={th}>Estado</th>
                    <th style={th}>Fecha</th>
                    <th style={th}>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {alerts.map(a => (
                    <tr key={a.id}>
                      <td style={td}>{a.message}</td>
                      <td style={td}>
                        {a.resolved ? (
                          <span style={inactive}>INACTIVA</span>
                        ) : (
                          <span style={active}>ACTIVA</span>
                        )}
                      </td>
                      <td style={td}>
                        {new Date(a.createdAt).toLocaleString()}
                      </td>
                      <td style={td}>
                        {!a.resolved && (
                          <button
                            style={resolveBtn}
                            onClick={() => handleResolve(a.id)}
                          >
                            Resolver
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

const layout = { display: "flex", height: "100vh" };
const content = { flex: 1, padding: 30, background: "#f1f5f9" };
const title = { fontSize: 24, fontWeight: "bold", marginBottom: 25 };

const card = {
  background: "#fff",
  padding: 24,
  borderRadius: 14,
  boxShadow: "0 10px 20px rgba(0,0,0,0.08)"
};

const subtitle = { fontSize: 18, fontWeight: 600, marginBottom: 15 };

const input = {
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #cbd5f5",
  width: "100%"
};

const empty = { color: "#64748b", fontStyle: "italic" };

const tableWrapper = { maxHeight: 350, overflowY: "auto" };
const table = { width: "100%", borderCollapse: "collapse" };

const th = {
  padding: 12,
  background: "#f8fafc",
  borderBottom: "2px solid #e2e8f0"
};

const td = {
  padding: 12,
  borderBottom: "1px solid #e5e7eb"
};

const active = {
  background: "#fee2e2",
  color: "#b91c1c",
  padding: "4px 10px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: "bold"
};

const inactive = {
  background: "#dcfce7",
  color: "#166534",
  padding: "4px 10px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: "bold"
};

const resolveBtn = {
  padding: "6px 12px",
  borderRadius: 8,
  border: "none",
  background: "#2563eb",
  color: "#fff",
  cursor: "pointer",
  fontSize: 12
};
