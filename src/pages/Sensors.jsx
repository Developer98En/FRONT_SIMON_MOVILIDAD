import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import { listDevices } from "../services/devices";
import api from "../api/api";

export default function Sensors() {
  const role = localStorage.getItem("role");

  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    deviceId: "",
    latitude: "",
    longitude: "",
    speed: "",
    fuelLevel: "",
    temperature: ""
  });

  if (role !== "ADMIN") {
    return (
      <div style={forbidden}>
        <h2>Acceso denegado</h2>
        <p>Solo los administradores pueden enviar datos de sensores.</p>
      </div>
    );
  }

  useEffect(() => {
    loadDevices();
  }, []);

  const loadDevices = async () => {
    setLoading(true);
    const res = await listDevices();
    setDevices(res.data);
    setLoading(false);
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!form.deviceId) {
      alert("Selecciona un dispositivo");
      return;
    }

    await api.post("/sensors", {
      deviceId: form.deviceId,
      latitude: Number(form.latitude),
      longitude: Number(form.longitude),
      speed: Number(form.speed),
      fuelLevel: Number(form.fuelLevel),
      temperature: Number(form.temperature)
    });

    alert("Lectura del sensor enviada correctamente");

    setForm({
      deviceId: "",
      latitude: "",
      longitude: "",
      speed: "",
      fuelLevel: "",
      temperature: ""
    });
  };

  return (
    <div style={layout}>
      <Sidebar />

      <main style={content}>
        <h2 style={title}>Ingreso de Datos del Sensor</h2>

        <div style={card}>
          <h3 style={subtitle}>Enviar Lectura</h3>

          {loading ? (
            <p>Cargando dispositivos...</p>
          ) : (
            <form onSubmit={submit} style={formStyle}>
              {/* DEVICE */}
              <label style={label}>
                Dispositivo
                <select
                  style={input}
                  value={form.deviceId}
                  onChange={e =>
                    setForm({ ...form, deviceId: e.target.value })
                  }
                  required
                >
                  <option value="">Seleccionar dispositivo</option>
                  {devices.map(d => (
                    <option key={d.id} value={d.id}>
                      {d.maskedDeviceId} - {d.vehiclePlate}
                    </option>
                  ))}
                </select>
              </label>

              {/* LAT */}
              <label style={label}>
                Latitud
                <input
                  style={input}
                  type="number"
                  step="any"
                  value={form.latitude}
                  onChange={e =>
                    setForm({ ...form, latitude: e.target.value })
                  }
                  placeholder="4.711"
                  required
                />
              </label>

              {/* LNG */}
              <label style={label}>
                Longitud
                <input
                  style={input}
                  type="number"
                  step="any"
                  value={form.longitude}
                  onChange={e =>
                    setForm({ ...form, longitude: e.target.value })
                  }
                  placeholder="-74.0721"
                  required
                />
              </label>

              {/* SPEED */}
              <label style={label}>
                Velocidad (km/h)
                <input
                  style={input}
                  type="number"
                  step="any"
                  value={form.speed}
                  onChange={e =>
                    setForm({ ...form, speed: e.target.value })
                  }
                  placeholder="65.4"
                  required
                />
              </label>

              {/* FUEL */}
              <label style={label}>
                Nivel de combustible (%)
                <input
                  style={input}
                  type="number"
                  step="any"
                  value={form.fuelLevel}
                  onChange={e =>
                    setForm({ ...form, fuelLevel: e.target.value })
                  }
                  placeholder="18.5"
                  required
                />
              </label>

              {/* TEMP */}
              <label style={label}>
                Temperatura (°C)
                <input
                  style={input}
                  type="number"
                  step="any"
                  value={form.temperature}
                  onChange={e =>
                    setForm({ ...form, temperature: e.target.value })
                  }
                  placeholder="82.3"
                  required
                />
              </label>

              <button style={button}>Enviar Lectura</button>
            </form>
          )}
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

const card = {
  maxWidth: 520,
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
  gap: 16
};

const label = {
  display: "flex",
  flexDirection: "column",
  fontSize: 14,
  fontWeight: 500,
  gap: 6
};

const input = {
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #cbd5f5",
  fontSize: 14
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

const forbidden = {
  padding: 60,
  textAlign: "center",
  fontSize: 18,
  color: "#b91c1c"
};
