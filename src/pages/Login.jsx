import { useState } from "react";
import { login } from "../services/auth";
import { createUser } from "../services/users";

export default function Login({ onLogin }) {
  const [mode, setMode] = useState("login"); // login | register
  const [error, setError] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "User"
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    localStorage.removeItem("token");
    localStorage.removeItem("role");

    try {
      await login(email, password);
      onLogin();
    } catch (err) {
      console.error("LOGIN ERROR:", err.response?.data || err.message);
      setError("Credenciales inválidas");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await createUser({
        ...form,
        role: form.role.toUpperCase()
      });

      alert("Usuario creado correctamente");
      setMode("login");
    } catch (err) {
      console.error("REGISTER ERROR:", err.response?.data || err.message);
      setError("Error al registrar usuario");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#1e1e1e",
        color: "#fff"
      }}
    >
      <form
        onSubmit={mode === "login" ? handleLogin : handleRegister}
        style={{
          width: 320,
          padding: 30,
          background: "#2b2b2b",
          borderRadius: 8
        }}
      >
        <h2 style={{ marginBottom: 20 }}>
          {mode === "login" ? "Login" : "Registro de Usuario"}
        </h2>

        {}
        {mode === "register" && (
          <>
            <input
              placeholder="Nombre"
              required
              style={inputStyle}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <select
              style={inputStyle}
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
            >
              <option value="User">User</option>
              <option value="Admin">Admin</option>
              {}
            </select>
          </>
        )}

        {}
        <input
          type="email"
          placeholder="Email"
          required
          style={inputStyle}
          value={mode === "login" ? email : form.email}
          onChange={(e) =>
            mode === "login"
              ? setEmail(e.target.value)
              : setForm({ ...form, email: e.target.value })
          }
        />

        {}
        <input
          type="password"
          placeholder="Password"
          required
          style={inputStyle}
          value={mode === "login" ? password : form.password}
          onChange={(e) =>
            mode === "login"
              ? setPassword(e.target.value)
              : setForm({ ...form, password: e.target.value })
          }
        />

        <button style={buttonStyle} type="submit">
          {mode === "login" ? "Login" : "Registrar"}
        </button>

        <button
          type="button"
          onClick={() => {
            setError("");
            setMode(mode === "login" ? "register" : "login");
          }}
          style={{
            ...buttonStyle,
            background: "transparent",
            border: "1px solid #555",
            marginTop: 10,
            color: "#fff",
          }}
        >
          {mode === "login"
            ? "Crear cuenta"
            : "Volver al login"}
        </button>

        {error && (
          <p style={{ color: "red", marginTop: 15 }}>
            {error}
          </p>
        )}
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: 8,
  marginBottom: 10,
  borderRadius: 4,
  border: "none"
};

const buttonStyle = {
  width: "100%",
  padding: 10,
  cursor: "pointer",
  borderRadius: 4,
  border: "none"
};
