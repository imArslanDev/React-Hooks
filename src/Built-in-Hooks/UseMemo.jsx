import { useMemo, useState } from "react";

const UseMemo = () => {
  const [number, setNumber] = useState(0);
  const [counter, setCounter] = useState(0);

  function cubeNum(num) {
    console.log(`Calculation Done!`);
    return Math.pow(num, 3);
  }

  // Without useMemo
  // const result = cubeNum(number)

  // With useMemo
  const result = useMemo(() => cubeNum(number), [number]) 

  return (
    <>
      <div className="flex items-center justify-center min-h-screen w-full">
        <div className="p-3 rounded-md border-2 border-black flex flex-col items-center justify-center gap-4">
          <input
            type="text"
            className="input w-full"
            onChange={(e) => setNumber(e.target.value)}
            value={number}
          />
          <h1 className="title">Cube of the number: {result}</h1>
          <button className="btn" onClick={() => setCounter(counter + 1)}>
            Counter++
          </button>
          <h2 className="title"> Counter: {counter} </h2>
        </div>
      </div>
    </>
  );
};

export default UseMemo;
