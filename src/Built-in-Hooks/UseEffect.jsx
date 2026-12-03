import { useEffect, useState } from "react";

const UseEffect = () => {
  const [count, setCount] = useState(0);

  // useEffect(callBackFunction , [dependencyArray])
  // callBackFunction => Required
  // dependencyArray => Optional

  // Example: 1 useEffect without dependancy array:
  // useEffect(() => {
  //   setTimeout(() => {
  //     setCount((count) => count + 1);
  //   }, 2000);
  // });

  // Example: 2 useEffect without Empty dependancy array:
  // useEffect(() => {
  //   setTimeout(() => {
  //     setCount((count) => count + 1);
  //   }, 2000);
  // }, []);

  // Example: 3 useEffect wuth dependancy array:
  useEffect(() => {
    console.log("UseEffect Run Hua");
  }, [count]);

  return (
    <>
      <div className="flex items-center justify-center min-h-screen flex-col gap-5">
        <h1 className="text-6xl font-bold text-black">
          I've Rendered {count} Times!
        </h1>
        <button className="btn" onClick={() => setCount((count) => count + 1)}>
          Increment
        </button>
      </div>
    </>
  );
};

export default UseEffect;
