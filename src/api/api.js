import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5068/api",
  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use(config => {
  if (config.url && !config.url.includes("/auth")) {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;
