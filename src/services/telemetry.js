import api from "../api/api";

export const sendTelemetry = (data) =>
  api.post("/telemetry", data);
