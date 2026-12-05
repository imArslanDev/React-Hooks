import { useCallback, useState } from "react";
import Header from "../Components/Header";

const UseCallBack = () => {
  const [counter, setCounter] = useState(0);

  // This is causing re-render
  const newFunc = () => {
    console.log("Hello");
  };

  // Solution: useCallBack
  //   const cachedFunc = useCallback(() => {}, [])

  // This will only re-render when we proivde any dependency
  const cachedFunc = useCallback((counter) => {}, [counter]);

  return (
    <>
      <div className="border-2 border-black rounded-md p-3 flex flex-col gap-4 items-center justify-center max-w-lg w-full mx-auto my-10">
        <Header newFunc={cachedFunc} />
        <h1 className="title">{counter}</h1>
        <button className="btn" onClick={() => setCounter((prev) => prev + 1)}>
          Increment
        </button>
      </div>
    </>
  );
};

export default UseCallBack;
