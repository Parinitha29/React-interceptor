let logs = [];

export const addLog = (log) => {
  logs.push({
    ...log,
    time: new Date().toLocaleTimeString(),
  });
};

export const getLogs = () => logs;