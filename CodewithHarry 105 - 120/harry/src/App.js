import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  const [value, setvalue] = useState(0);
  return (
    <div className="App">
      <div className="value">{value}</div>
      <Navbar logoText="Aryan Sinha" />

      <button
        onClick={() => {
          setvalue(value + 1);
        }}
      >
        Click me
      </button>
      <Footer />
    </div>
  );
}

export default App;
