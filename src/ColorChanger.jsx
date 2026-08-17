import React, { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("#ffffff");

  const handleColorChange = (event) => {
    setColor(event.target.value);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 transition-colors duration-300"
      style={{ backgroundColor: color }}
    >
      <div className="w-full max-w-md bg-white/95 backdrop-blur rounded-xl border border-slate-200 shadow-lg p-6 text-center">
        <h1 className="text-xl font-bold text-slate-800 mb-2">Background Color Changer</h1>
        <p className="text-sm text-slate-500 mb-4">Select a color to change the background:</p>
        <input
          type="color"
          value={color}
          onChange={handleColorChange}
          className="w-16 h-12 rounded cursor-pointer border border-slate-300 p-1 mx-auto bg-white mb-3"
        />
        <p className="text-sm font-medium text-slate-700">Selected Color: <span className="font-mono uppercase">{color}</span></p>
      </div>
    </div>
  );
}

export default ColorChanger;
