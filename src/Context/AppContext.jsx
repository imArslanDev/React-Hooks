import { createContext } from "react";

export const AppContext = createContext();

const ContextProvider = (props) => {
  const userInfo = {
    name: "Arslan King",
    age: 20,
    email: "imArslan@gmail.com",
    profession: "Actor, Software Engineer, AI Automations and Content Marketing Expert",
    phone: "+1234567890"
  };

  const jobType = "Full Time"

  return (
    <AppContext.Provider value={{userInfo, jobType}}>
        {props.children}
    </AppContext.Provider>
  );
};

export default ContextProvider;
