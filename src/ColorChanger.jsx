import React, { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("#3b82f6");

  const handleColorChange = (event) => {
    setColor(event.target.value);
  };

  return (
    <div className="color-container" style={{ backgroundColor: color }}>
      <div className="control-card">
        <h1>🎨 Color Changer</h1>
        <p>Pick a color to instantly update the background</p>
        <div className="color-picker-wrapper">
          <input
            type="color"
            value={color}
            onChange={handleColorChange}
            className="color-input"
          />
        </div>
        <div>
          <span className="hex-badge">HEX: {color.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}

export default ColorChanger;
