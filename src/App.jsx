import UseCallBack from "./Built-in-Hooks/UseCallBack";
import UseContext from "./Built-in-Hooks/UseContext";
import UseEffect from "./Built-in-Hooks/UseEffect";
import UseLayoutEffectHook from "./Built-in-Hooks/UseLayoutEffectHook";
import UseMemo from "./Built-in-Hooks/UseMemo";
import UseReducer from "./Built-in-Hooks/UseReducer";
import UseRef from "./Built-in-Hooks/UseRef";
import UseState from "./Built-in-Hooks/UseState";
import useLocalStorage from "./Custom-Hooks/useLocalStorage";

const App = () => {
  const [name, setName] = useLocalStorage("userName", "");
  const [age, setAge] = useLocalStorage("userAge", 18);
  const [email, setEmail] = useLocalStorage("userEmail", "");

  return (
    <>
      {/* Built In React Hooks */}
      {/* <UseState/> */}
      {/* <UseEffect/> */}
      {/* <UseRef/> */}
      {/* <UseMemo/> */}
      {/* <UseCallBack/> */}
      {/* <UseContext/> */}
      {/* <UseReducer/> */}
      {/* <UseLayoutEffectHook /> */}
      <div className="border-2 border-gray-900 rounded-md max-w-xl mx-auto my-10 p-4">
        <input
          className="input w-full"
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <h2 className="title">Hello, {name}!</h2>
      </div>
    </>
  );
};

export default App;
