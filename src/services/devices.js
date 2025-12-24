import api from "../api/api";

export const createDevice = (data) => {
  return api.post("/devices", data);
};

export const listDevices = () => {
  return api.get("/devices");
};

export const assignDevice = (userId, deviceId) => {
  return api.post("/devices/assign", {
    userId,
    deviceId
  });
};
