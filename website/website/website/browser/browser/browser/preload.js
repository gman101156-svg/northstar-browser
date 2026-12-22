const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("northstar", {
  appName: "Northstar Browser",
  version: "1.0.0"
});
