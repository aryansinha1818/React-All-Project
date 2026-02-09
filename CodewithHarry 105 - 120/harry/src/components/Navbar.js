import React from "react";

const Navbar = (props) => {
  return (
    <div>
      <div className="head" id="logo">
        {props.logoText}
      </div>
      <ul>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </div>
  );
};

export default Navbar;
