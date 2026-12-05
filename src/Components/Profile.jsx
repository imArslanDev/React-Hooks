import { useContext } from "react";
import Contact from "./Contact";
import { AppContext } from "../Context/AppContext";

const Profile = () => {
  const {userInfo} = useContext(AppContext);
  const {name, age, email, profession} = userInfo
  return (
    <>
      <div className="max-w-2xl w-full mx-auto my-5 bg-gray-300 rounded-md p-3">
        <div><span className="badge static!">Name</span> : {name}</div>
        <div><span className="badge static!">Age</span> : {age}</div>
        <div><span className="badge static!">Email</span> : {email}</div>
        <div><span className="badge static!">Profession</span> : {profession}</div>
        <Contact />
      </div>
    </>
  );
};

export default Profile;
