import { useEffect, useState } from "react";
import React from "react";
import "./index.css"; // gradient animation + custom keyframes

export default function App() {
  const [counters, setCounters] = useState([0, 0, 0]);
  const [darkMode, setDarkMode] = useState(false);
  const [history, setHistory] = useState([]);

  // Load counters from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("counters");
    if (saved) setCounters(JSON.parse(saved));
  }, []);

  // Save counters to localStorage
  useEffect(() => {
    localStorage.setItem("counters", JSON.stringify(counters));
  }, [counters]);

  // Handlers
  const increment = (index) => {
    setCounters((prev) => {
      const updated = [...prev];
      if (updated[index] < 10) updated[index] += 1;
      return updated;
    });
    setHistory((prev) => [...prev, `Counter ${index + 1} incremented`]);
  };

  const decrement = (index) => {
    setCounters((prev) => {
      const updated = [...prev];
      if (updated[index] > 0) updated[index] -= 1;
      return updated;
    });
    setHistory((prev) => [...prev, `Counter ${index + 1} decremented`]);
  };

  const resetCounter = (index) => {
    setCounters((prev) => prev.map((c, i) => (i === index ? 0 : c)));
    setHistory((prev) => [...prev, `Counter ${index + 1} reset`]);
  };

  const resetAll = () => {
    setCounters(counters.map(() => 0));
    setHistory((prev) => [...prev, "All counters reset"]);
  };

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div
      className={
        darkMode
          ? "bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center transition-colors duration-700"
          : "animated-gradient text-white min-h-screen flex flex-col items-center justify-center transition-colors duration-700"
      }
    >
      {/* Toggle Theme Button */}
      <div
        className="absolute top-4 right-4 sm:static sm:self-end mb-4 sm:mb-0 z-50 animate-fade-in"
      >
        <button
          onClick={toggleTheme}
          className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded shadow transition duration-300 hover:scale-105"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Counters Grid */}
      <div className="flex justify-center w-full mt-20 sm:mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {counters.map((count, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 text-center rounded-2xl p-6 shadow-md w-72 transform transition duration-500 hover:scale-105 animate-fade-up"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <h2 className="text-xl font-bold mb-4">Counter {i + 1}</h2>
              <div
                key={count}
                className="text-5xl font-extrabold mb-4 animate-pop"
              >
                {count}
              </div>
              <div className="flex justify-center gap-2">
                <button
                  onClick={() => decrement(i)}
                  className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded transition duration-300 hover:scale-110"
                >
                  ➖
                </button>
                <button
                  onClick={() => resetCounter(i)}
                  className="px-4 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded transition duration-300 hover:scale-110"
                >
                  🔄
                </button>
                <button
                  onClick={() => increment(i)}
                  className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded transition duration-300 hover:scale-110"
                >
                  ➕
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reset All Button */}
      <button
        onClick={resetAll}
        className="px-6 py-2 bg-black text-white rounded mt-8 shadow transition duration-500 hover:scale-105 animate-fade-in"
        style={{ animationDelay: "0.8s" }}
      >
        Reset All
      </button>

      {/* History Section */}
      <div
        className="mt-6 w-80 bg-white dark:bg-gray-800 p-4 rounded shadow-inner max-h-40 overflow-auto animate-fade-in"
        style={{ animationDelay: "1s" }}
      >
        <h3 className="font-bold mb-2">History</h3>
        <ul className="text-sm space-y-1">
          {history.map((item, idx) => (
            <li
              key={idx}
              className="animate-slide-in"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              • {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
