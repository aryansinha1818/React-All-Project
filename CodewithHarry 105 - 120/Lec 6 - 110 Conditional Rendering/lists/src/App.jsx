import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [showBtn, setShowBtn] = useState(false);
  // Corrected useState for todos to be an array of objects
  const [todos, setTodos] = useState([
    {
      title: "Hey",
      desc: "I am a good todo",
    },
    {
      title: "Hey another todo",
      desc: "I am a good toDo too",
    },
    {
      title: "Aryan Sinha",
      desc: "He will get 24 LPA software job soon",
    },
  ]);

  const Todo = ({ todo }) => {
    return (
      <div className="m-4 border-1 border-red-400">
        <div className="toDo">{todo.title}</div>
        <div className="todo">{todo.desc}</div>
      </div>
    );
  };

  return (
    <>
      <div>
        <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noopener noreferrer">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      {/* Corrected mapping over todos state array */}
      {todos.map((todo, index) => (
        <Todo key={index} todo={todo} />
      ))}
      <div className="card">
        {showBtn && <button> True </button>}
        <button onClick={() => setShowBtn(!showBtn)}>count is {count}</button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
