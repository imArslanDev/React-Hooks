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
      return { ...prev, color: "Blue" };
    });
  };

  const [count, setCount] = useState(0);

  function increment() {
    setCount( count + 1) // 1
  }

  function incrementBy5() {
    // Wrong Way
    // setCount( count + 1) // 1
    // setCount( count + 1) // 1
    // setCount( count + 1) // 1
    // setCount( count + 1) // 1
    // setCount( count + 1) // 1

    // Correct Way
    setCount((prevCount) => prevCount + 1); // 0 + 1
    setCount((prevCount) => prevCount + 1); // 1 + 1
    setCount((prevCount) => prevCount + 1); // 2 + 1 
    setCount((prevCount) => prevCount + 1); // 3 + 1
    setCount((prevCount) => prevCount + 1); // 4 + 1
  }

  function decrement() {
    if (count > 0) {
      setCount(count - 1);
    }
  }
  return (
    <>
      {/* Example 1 */}
      <div className="borderBox relative">
        <span className="badge">Example #1</span>
        <h1 className="text-4xl font-bold">My Favourite color is {color}</h1>
        <button className="btn" onClick={changeColor}>
          Blue
        </button>
      </div>

      {/* Example 2 */}
      <div className="borderBox relative">
        <span className="badge">Example #2</span>
        <h2 className="text-4xl font-bold">{car.brand}</h2>
        <p className="text-lg font-medium">
          It is a {car.color} {car.modal} from {car.year}
        </p>
        <button className="btn" onClick={changeCarColor}>
          Blue
        </button>
      </div>

      {/* Example 3 */}
      <div className="borderBox relative">
        <span className="badge">Example #3</span>
        <h2 className="text-4xl font-bold">Count: {count}</h2>
        <div className="flex items-center justify-center gap-5">
          <button className="btn" onClick={increment}>
            Increment
          </button>
          <button className="btn" onClick={incrementBy5}>
            Increment By 5
          </button>
          <button className="btn" onClick={decrement}>
            Decrement
          </button>
        </div>
      </div>
    </>
  );
};

export default UseState;
