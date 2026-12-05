import { useContext } from "react";
import { AppContext } from "../Context/AppContext";

const Contact = () => {
  const { userInfo } = useContext(AppContext);
  return (
    <>
      <div>Contact</div>
      <p>Phone: {userInfo.phone} </p>
    </>
  );
};

export default Contact;
