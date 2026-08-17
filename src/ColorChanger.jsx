import React, { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("#38bdf8");

  const handleColorChange = (event) => {
    setColor(event.target.value);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 transition-all duration-500"
      style={{ backgroundColor: color }}
    >
      <div className="w-full max-w-md bg-slate-900/90 backdrop-blur-lg rounded-2xl p-8 border border-white/10 shadow-2xl text-center text-white">
        <h1 className="text-3xl font-extrabold mb-2">Background Color Changer</h1>
        <p className="text-slate-400 text-sm mb-6">Select a color to update the webpage background</p>
        
        <div className="my-6">
          <input
            type="color"
            value={color}
            onChange={handleColorChange}
            className="w-24 h-24 rounded-full border-4 border-white/20 cursor-pointer shadow-xl bg-transparent p-0 overflow-hidden mx-auto"
          />
        </div>

        <div className="mt-4">
          <span className="px-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-200 font-mono font-bold text-base">
            Selected Color: {color.toUpperCase()}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ColorChanger;
