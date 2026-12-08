import React, { useState } from "react";
import NewFoodInput from "./NewFoodInput";
import "./styles.css";
import Food from "./Food.jsx";

export default function App() {
  const [foodsToTry, setFoodsToTry] = useState([]);

  const addFoodItem = (food) => {
    setFoodsToTry([food, ...foodsToTry]);
  };

  const deleteFood = (foodToDelete) => {
    const updatedFoods = foodsToTry.filter((food) => {
      return food !== foodToDelete;
    });
    setFoodsToTry(updatedFoods);
  };

  return (
    <div className="App">
      <h1>New Foods to Try</h1>
      <NewFoodInput addFoodItem={addFoodItem} />
      <ul className="food-list">
        {foodsToTry.map((food, index) => {
          return <Food food={food} key={index} deleteFood={deleteFood} />;
        })}
      </ul>
    </div>
  );
}
