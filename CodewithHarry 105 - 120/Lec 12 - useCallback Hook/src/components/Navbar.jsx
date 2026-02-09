import { memo } from "react";

const Navbar = ({ adjective, getAdjective }) => {
  console.log("Navbar is rendered");
  return (
    <>
      <div>I am {adjective} Navbar.</div>
      <button
        onClick={() => {
          getAdjective();
        }}
      >
        Change me
      </button>
    </>
  );
};

export default memo(Navbar);
