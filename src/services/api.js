// src/services/api.js

import axios from "axios";
import { getLogger, logExceptionWithContext } from "../utils/logger";
import { addLog } from "../utils/logStore";

const logger = getLogger("API");

// Create Axios instance
const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com", // public API for testing
});


// 🔹 REQUEST INTERCEPTOR
api.interceptors.request.use(
  (config) => {
    console.log("Request Sent:", config.url);

    // Store log
    addLog({
      type: "INFO",
      message: `Request → ${config.url}`,
    });

    return config;
  },
  (error) => {
    logExceptionWithContext(logger, "Request Error", error);

    addLog({
      type: "ERROR",
      message: error.message,
    });

    return Promise.reject(error);
  }
);


// 🔹 RESPONSE INTERCEPTOR
api.interceptors.response.use(
  (response) => {
    console.log("Response Received:", response.status);

    // Store log
    addLog({
      type: "SUCCESS",
      message: `Response → ${response.status}`,
    });

    return response;
  },
  (error) => {
    logExceptionWithContext(logger, "Response Error", error);

    addLog({
      type: "ERROR",
      message: error.message,
    });

    return Promise.reject(error);
  }
);


export default api;