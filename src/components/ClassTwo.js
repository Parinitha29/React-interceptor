import React from "react";

const ClassTwo = () => {
  const run = () => {
    let arr = [1, 2, 3];
    console.log(arr[10]);
  };

  return <button onClick={run}>Run ClassTwo</button>;
};

export default ClassTwo;