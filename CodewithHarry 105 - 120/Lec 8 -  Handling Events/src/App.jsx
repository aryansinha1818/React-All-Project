import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  // const [name, setname] = useState("Aryan");
  //declared as empty object
  const [form, setform] = useState({});
  // const [form, setform] = useState({ email: "", phone: "" });

  const handleClick = () => {
    // alert("Hey I am clicked!");
  };
  const handleMouseOver = () => {
    // alert("Hey, I am a mouse over.");
  };
  const handleChange = (e) => {
    //setname(e.target.value);
    setform({ ...form, [e.target.name]: e.target.value });
    console.log(form);
  };
  return (
    <>
      <div className="button">
        <button onClick={handleClick}>Click me</button>
      </div>
      <div className="red" onMouseOver={handleMouseOver}>
        I am a red div.
      </div>
      <input
        type="text"
        name="email"
        value={form.email ? form.email : ""}
        onChange={handleChange}
      />
      <br />
      <input
        type="text"
        name="phone"
        value={form.phone ? form.phone : ""}
        onChange={handleChange}
      />
      {/* <input
        type="text"
        name="email"
        value={form.email}
        onChange={handleChange}
      />
      <br />
      <input
        type="text"
        name="phone"
        value={form.phone}
        onChange={handleChange}
      /> */}
    </>
  );
}

export default App;
