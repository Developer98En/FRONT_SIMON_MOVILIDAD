import api from "../api/api";

export const listAlertsByDevice = (deviceId) => {
  return api.get(`/alerts/device/${deviceId}`);
};

export const resolveAlert = (id) => {
  return api.put(`/alerts/${id}/resolve`);
};
