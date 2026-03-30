import React from "react";

const ClassThree = () => {
  const run = () => {
    let obj = { a: 1 };
    console.log(obj.b);
  };

  return <button onClick={run}>Run ClassThree</button>;
};

export default ClassThree;