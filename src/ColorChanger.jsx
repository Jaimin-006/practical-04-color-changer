import React, { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("#6366f1");

  const handleColorChange = (event) => {
    setColor(event.target.value);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 transition-colors duration-500"
      style={{ backgroundColor: color }}
    >
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl border border-white/40 shadow-2xl p-8 text-center">
        <h1 className="text-2xl font-extrabold text-slate-900 mb-1">
          Background Color Changer
        </h1>
        <p className="text-sm text-slate-600 mb-6">
          Select a color to change the background:
        </p>

        <div className="my-4">
          <input
            type="color"
            value={color}
            onChange={handleColorChange}
            className="w-20 h-20 rounded-full border-4 border-white shadow-lg cursor-pointer bg-transparent p-0 mx-auto"
          />
        </div>

        <div className="mt-4">
          <span className="inline-block px-4 py-2 rounded-xl bg-slate-900 text-white font-mono font-bold text-sm shadow">
            Selected Color: {color.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ColorChanger;
