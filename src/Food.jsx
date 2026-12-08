import React from "react";

const Food = (props) => {
  return (
    <li>
      <span className="delete" onClick={() => props.deleteFood(props.food)}>
        X {props.food}
      </span>
    </li>
  );
};

export default Food;
