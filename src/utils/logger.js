export const getLogger = (name) => {
  return {
    error: (msg, error) => {
      console.error(`[${name}] ${msg}`, error);
    },
  };
};

export const logExceptionWithContext = (logger, message, error) => {
  logger.error(message, error);
};