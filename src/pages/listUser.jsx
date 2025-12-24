import { useEffect, useState } from "react";
import { listUsers } from "../services/users";
import { assignDevice } from "../services/devices";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    listUsers().then(res => setUsers(res.data));
  }, []);

  return (
    <div>
      <h2>Usuarios</h2>

      {users.map(u => (
        <div key={u.id}>
          <strong>{u.name}</strong>
          <button onClick={() => assignDevice("device-id", u.id)}>
            Asignar dispositivo
          </button>
        </div>
      ))}
    </div>
  );
}
