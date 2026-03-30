import React from "react";
import api from "../services/api";

const ClassOne = () => {
  const run = async () => {
    console.log("CLICK WORKING");

    try {
      const res = await api.get("/posts/1");
      console.log("DATA:", res.data);
    } catch (error) {
      console.log("Handled globally", error);
    }
  };

  return <button onClick={run}>Run ClassOne</button>;
};

export default ClassOne;