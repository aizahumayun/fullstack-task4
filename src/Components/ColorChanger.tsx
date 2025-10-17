import React, { useState } from "react";

const ColorChanger = () => {
  const [bgColor, setBgColor] = useState<string>("gray");
  const colors = [
    "red",
    "green",
    "blue",
    "yellow",
    "orange",
    "pink",
    "brown",
    "amber",
    "cyan",
  ];
  const colorClasses: Record<string, string> = {
    red: "bg-red-500",
    green: "bg-green-500",
    blue: "bg-blue-500",
    orange: "bg-orange-500",
    pink: "bg-pink-500",
    brown: "bg-amber-900", // Tailwind me brown direct nahi hota, amber shade use karo
    amber: "bg-amber-500",
    cyan: "bg-cyan-500",
    gray: "bg-gray-400",
    yellow: "bg-yellow-500",
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputColor = e.target.value.trim().toLowerCase();
    if (colors.includes(inputColor)) {
      setBgColor(inputColor);
    } else {
      setBgColor("gray");
    }
  };
  const applyRandomColor = () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setBgColor(randomColor);
  };
  const displayColorName = bgColor ? bgColor : "no color selected";
  return (
    <div
      className={`h-72 w-lg p-6 m-4 roundeed-lg flex flex-col items-centerjustify-center transition-all duration-200 ${colorClasses[bgColor]}`}
    >
      <p className="font-semibold text-white">
        Enter Color (allowed: red, green, blue, orange, yellow, pink, brown, amber,
        cyan):
      </p>
      <input
        type="text"
        className="border border-white rounded p-2 m-2 focus:outline-none "
        placeholder="Enter a color"
        onChange={handleInputChange}
      />
      <button
        className="bg-blue-500 text-white font-bold rounded p-2 m-2"
        onClick={applyRandomColor}
      >
        Random color
      </button>
      <p className="p-2 m-2">Current background = {displayColorName}</p>
    </div>
  );
};

export default ColorChanger;
