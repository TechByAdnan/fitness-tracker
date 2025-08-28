import React, { useState, useEffect } from "react";

function RestTimerCard() {
  const [timeLeft, setTimeLeft] = useState(60); 
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(60); 
  };

  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="card text-center p-4 shadow-sm">
      <h5 className="mb-3">⏱ Rest Timer</h5>
      <h2 className="display-4">{formatTime(timeLeft)}</h2>

      <div className="mt-3">
        <button
          className="btn btn-success me-2"
          onClick={handleStart}
          disabled={isRunning}
        >
          Start
        </button>
        <button
          className="btn btn-warning me-2"
          onClick={handlePause}
          disabled={!isRunning}
        >
          Pause
        </button>
        <button className="btn btn-danger" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default RestTimerCard;
