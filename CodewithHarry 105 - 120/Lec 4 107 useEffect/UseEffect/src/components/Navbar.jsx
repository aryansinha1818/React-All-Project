import React1, { useEffect } from "react";

const Navbar = ({ color }) => {
  useEffect(() => {
    alert("Color was changed");
  }, [color]);

  return <div>I am a {color} of color</div>;
};

export default Navbar;
