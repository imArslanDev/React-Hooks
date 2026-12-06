import { act, useReducer } from "react";

const UseReducer = () => {
  // useReducer accepts 2 arguments:
  //          1- Reducer function
  //          2- Default State

  // 1: Initial State
  const initialState = { count: 0 };

  // 2: Reducer Function: It accepts 2 parameters
  // 1- Current State
  // 2- Action
  const reducer = (state, action) => {
    // This reducer function will return updated state
    if (action === "increase") {
      console.log("Action:", action);
      return { count: state.count + 1 };
    } else if (action === "decrease") {
      console.log("Action:", action);
      return { count: state.count - 1 };
    }
  };

  // useReducer returns 1 array same as useState does:
  // and Provide 2 things state & dispatch menthod
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <div className="max-w-xl w-full flex items-center justify-center flex-col mx-auto my-10 gap-2 border-2 border-gray-900 rounded-lg p-4 min-h-40  ">
        <h1 className="font-bold text-2xl flex items-center justify-center border h-12 w-12 border-gray-900 rounded-[50%]">
          {state.count}
        </h1>
        <div className="flex items-center justify-between gap-10">
          <button className="btn" onClick={() => dispatch("increase")}>
            Increment
          </button>
          <button className="btn" onClick={() => dispatch("decrease")}>
            Decrement
          </button>
        </div>
      </div>
    </>
  );
};

export default UseReducer;
