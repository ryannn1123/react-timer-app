import React, { useState, useEffect } from "react";
import "./App.css";

function Timer({ timer, onDelete, onUpdate }) {
  useEffect(() => {
    let interval = null;

    if (timer.status === "playing") {
      interval = setInterval(() => {
        onUpdate(timer.id, timer.time - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [timer.status, timer.time]);

  const handlePlay = () => {
    onUpdate(timer.id, timer.time, "playing");
  };

  const handlePause = () => {
    onUpdate(timer.id, timer.time, "paused");
  };

  const handleStop = () => {
    onUpdate(timer.id, timer.initialTime, "stopped");
  };

  return (
    <div className="timer">
      <h3>Time: {timer.time}s</h3>
      <p>Status: {timer.status}</p>

      <button onClick={handlePlay}>Play</button>
      <button onClick={handlePause}>Pause</button>
      <button onClick={handleStop}>Stop</button>
      <button onClick={() => onDelete(timer.id)}>Delete</button>
    </div>
  );
}

export default function App() {
  const [timers, setTimers] = useState([]);
  const [input, setInput] = useState("");

  const addTimer = () => {
    if (!input) return;

    const newTimer = {
      id: Date.now(),
      time: Number(input),
      initialTime: Number(input),
      status: "paused",
    };

    setTimers([...timers, newTimer]);
    setInput("");
  };

  const deleteTimer = (id) => {
    setTimers(timers.filter((t) => t.id !== id));
  };

  const updateTimer = (id, newTime, newStatus) => {
    setTimers((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;

        let status = newStatus ?? t.status;
        let time = newTime;

        if (time <= 0) {
          time = 0;
          status = "finished";
        }

        return { ...t, time, status };
      })
    );
  };

  return (
    <div className="App">
      <h1>React Timer App</h1>

      <input
        type="number"
        placeholder="Seconds"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addTimer}>Add Timer</button>

      {timers.map((timer) => (
        <Timer
          key={timer.id}
          timer={timer}
          onDelete={deleteTimer}
          onUpdate={updateTimer}
        />
      ))}
    </div>
  );
}