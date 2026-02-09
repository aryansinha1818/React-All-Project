import { useState, useEffect } from "react";

const RandomColor = () => {
  const [typeOfColor, settypeOfColor] = useState("hex");
  const [color, setColor] = useState("#000000");

  function randomColor(length) {
    return Math.floor(Math.random() * length);
  }

  function generateHexColor() {
    const hex = [1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
    let hexColor = "#";
    for (let i = 0; i < 6; i++) {
      hexColor += hex[randomColor(hex.length)];
    }
    setColor(hexColor);
  }

  function generateRGBColor() {
    const r = randomColor(256);
    const g = randomColor(256);
    const b = randomColor(256);
    setColor(`rgb(${r},${g},${b})`);
  }

  useEffect(() => {
    if (typeOfColor === "rgb") generateRGBColor();
    else generateHexColor();
  }, [typeOfColor]);

  return (
    <>
      <div
        className="container"
        style={{
          width: "100vw",
          height: "100vh",
          background: color,
        }}
      >
        <button onClick={() => settypeOfColor("hex")} className="btnSize">
          Hex Color
        </button>
        <button onClick={() => settypeOfColor("rgb")} className="btnSize">
          RGB Color
        </button>
        <button
          onClick={typeOfColor === "hex" ? generateHexColor : generateRGBColor}
          className="btnSize"
        >
          Generate Random Color
        </button>
        <div className="res">
          <h2 className="">
            {typeOfColor === "rgb" ? "RGB Color" : "HEX Color"}
          </h2>
          <h1>{color}</h1>
        </div>
      </div>
    </>
  );
};

export default RandomColor;
