import React from "react";
import "./Card.css";

const Card = (props) => {
  return (
    <div className="card">
      <h1>{props.title}</h1>
      <p>Description - Defining the purpose</p>
    </div>
  );
};

export default Card;
