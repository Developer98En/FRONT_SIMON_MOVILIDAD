import api from "../api/api";

export async function createUser(data) {
  return api.post("/auth/register", {
    name: data.name,
    email: data.email,
    password: data.password,
    role: data.role
  });
}

export const listUsers = () =>
  api.get("/users");