import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Devices from "./pages/Devices";
import Alerts from "./pages/Alerts";
import Sensors from "./pages/Sensors"; 

export default function App() {
  const [logged, setLogged] = useState(
    !!localStorage.getItem("token")
  );

  const handleLogout = () => {
    localStorage.clear();
    setLogged(false);
  };

  if (!logged) {
    return <Login onLogin={() => setLogged(true)} />;
  }

  return (
    <Routes>
      <Route path="/" element={<Dashboard onLogout={handleLogout} />} />
      <Route path="/users" element={<Users />} />
      <Route path="/devices" element={<Devices />} />
      <Route path="/sensors" element={<Sensors />} />
      <Route path="/alerts" element={<Alerts />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
