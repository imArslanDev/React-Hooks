import { useState } from "react";

const UseState = () => {
  // Without useState Hook
  // let color = "Black"

  // const changeColor = () => {
  //     color = "Blue"
  //     console.log("Color:", color)
  // }

  // with UseState Hook
  const [color, setColor] = useState("Black");

  const changeColor = () => {
    setColor("Blue");
  };

  // Multiple States
  // const [brand, setBrand] = useState("Ferrari")
  // const [modal, setModal] = useState("Roma")
  // const [year, setYear] = useState("2026")
  // const [carColor, setCarColor] = useState("Red")

  // Use Object Instead
  const [car, setCar] = useState({
    brand: "Ferari",
    modal: "Roma",
    year: "2026",
    color: "Red",
  });

  const changeCarColor = () => {
    setCar((prev) => {
        return {...prev, color: "Blue"}
    })
  }
  return (
    <>
      <div className="borderBox">
        <h1 className="text-4xl font-bold">My Favourite color is {color}</h1>
        <button className="btn" onClick={changeColor}>
          Blue
        </button>
      </div>

      <div className="borderBox">
        <h2 className="text-4xl font-bold">{car.brand}</h2>
        <p className="text-lg font-medium">
          It is a {car.color} {car.modal} from {car.year}
        </p>
        <button className="btn" onClick={changeCarColor}>Blue</button>
      </div>
    </>
  );
};

export default UseState;
