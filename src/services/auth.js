import api from "../api/api";

export async function login(email, password) {
  const res = await api.post("/auth/login", {
    email: email.trim(),
    password
  });

  localStorage.setItem("token", res.data.token);
  localStorage.setItem("role", res.data.role);
  localStorage.setItem("userId", res.data.userId);

  return res.data;
}
