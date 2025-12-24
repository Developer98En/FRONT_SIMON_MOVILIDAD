import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import MapView from "../components/MapView";
import Charts from "../components/Charts";
import { listDevices } from "../services/devices";
import { connectTelemetry } from "../websocket/signalr";

export default function Dashboard() {
  const [devices, setDevices] = useState([]);
  const [deviceId, setDeviceId] = useState("");
  const [position, setPosition] = useState({ lat: 4.6, lng: -74.1 });
  const [telemetry, setTelemetry] = useState([]);

  useEffect(() => {
    loadDevices();

    const cached = localStorage.getItem("telemetry");
    if (cached) {
      setTelemetry(JSON.parse(cached));
    }
  }, []);

  const loadDevices = async () => {
    const res = await listDevices();
    setDevices(res.data.filter(d => d.userId));
  };

  useEffect(() => {
    if (!deviceId) return;

    const connection = connectTelemetry(deviceId, data => {
      setPosition({ lat: data.latitude, lng: data.longitude });

      setTelemetry(prev => {
        const updated = [...prev, data].slice(-20); // últimos 20
        localStorage.setItem("telemetry", JSON.stringify(updated));
        return updated;
      });
    });

    return () => {
      connection.stop();
    };
  }, [deviceId]);

  return (
    <div style={layout}>
      <Sidebar />

      <main style={content}>
        {/* HEADER */}
        <div style={header}>
          <h2>Fleet Monitoring Dashboard</h2>

          <select
            style={select}
            value={deviceId}
            onChange={e => setDeviceId(e.target.value)}
          >
            <option value="">Seleccionar dispositivo</option>
            {devices.map(d => (
              <option key={d.id} value={d.id}>
                {d.maskedDeviceId} - {d.vehiclePlate}
              </option>
            ))}
          </select>
        </div>

        {!deviceId ? (
          <p style={empty}>Selecciona un dispositivo para ver datos</p>
        ) : (
          <div style={grid}>
            {}
            <div style={card}>
              <h3 style={subtitle}>Ubicación en Tiempo Real</h3>
              <MapView position={position} />
            </div>

            {}
            <div style={card}>
              <h3 style={subtitle}>Telemetría</h3>
              <Charts data={telemetry} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

const layout = { display: "flex", height: "100vh" };

const content = {
  flex: 1,
  padding: 25,
  background: "#f1f5f9",
  overflowY: "auto"
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 20
};

const grid = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 20
};

const card = {
  background: "#fff",
  padding: 20,
  borderRadius: 12,
  boxShadow: "0 10px 20px rgba(0,0,0,0.08)"
};

const subtitle = {
  fontSize: 16,
  fontWeight: "bold",
  marginBottom: 10
};

const select = {
  padding: "8px 12px",
  borderRadius: 8,
  border: "1px solid #cbd5f5"
};

const empty = {
  marginTop: 50,
  textAlign: "center",
  fontSize: 16,
  color: "#64748b"
};
