import "./App.css";
import Tree from "./Components/Tree";
import menus from "./Components/Data";

const App = () => {
  return (
    <>
      <Tree menus={menus} />
    </>
  );
};

export default App;
