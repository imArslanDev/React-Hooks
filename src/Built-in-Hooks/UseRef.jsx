import { useEffect, useRef, useState } from "react";

const UseRef = () => {
  // Example 1: Proof Component rendering

  // With useState
  const [val, setVal] = useState(0);
  //   const [count, setCount] = useState(0);

  //   useEffect(() => {
  //     setCount(prev => prev + 1);
  //   });

  // With useRef
  const count = useRef(0);

  useEffect(() => {
    count.current = count.current + 1;
  });

  // Example 2: Accessing DOM Element using useRef
  const inputElem = useRef()

  const btnClickHandler = () => {
    console.log(inputElem.current.value)
    inputElem.current.style.backgroundColor = "RoyalBlue"
    inputElem.current.style.color = "white"
  }

  return (
    <>
      <div className="flex items-center justify-center min-h-screen gap-4 flex-col">
        <div className="flex flex-col gap-5 relative items-center justify-center max-w-lg w-full border-2 border-black rounded-md p-2"> 
          <span className="badge">Example: 1</span>
          <div className="flex items-center justify-center gap-5">
          <button onClick={() => setVal((prev) => prev - 1)} className="btn">-1</button>
          <h1 className="text-4xl font-bold text-black">{val}</h1>
          <button onClick={() => setVal((prev) => prev + 1)} className="btn">+1</button>
          </div>
          <h1 className="text-3xl font-bold text-black">
            Render Count: {count.current}
          </h1>
        </div>
        <div className="flex flex-col gap-5 relative items-center justify-center max-w-lg w-full border-2 border-black rounded-md p-2"> 
          <span className="badge">Example: 2</span>
          <div className="flex items-center justify-center gap-5">
            <input type="text" ref={inputElem} className="border border-black rounded-sm p-1" /> 
            <button onClick={btnClickHandler} className="btn">Click Here</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default UseRef;
