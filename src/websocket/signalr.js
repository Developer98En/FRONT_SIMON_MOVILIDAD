import * as signalR from "@microsoft/signalr";

export const connectTelemetry = (deviceId, onMessage) => {
  const connection = new signalR.HubConnectionBuilder()
    .withUrl("http://localhost:5068/telemetry")
    .withAutomaticReconnect()
    .build();

  connection.start().then(() => {
    connection.invoke("JoinDeviceGroup", deviceId);
  });

  connection.on("telemetryUpdate", onMessage);

  return connection;
};
