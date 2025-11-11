import Intro from "./Intro";
import { useContext } from "react";
import UserContext from "../contextApi/UserContext";
const Profile = () => {
  const { user } = useContext(UserContext);
  return (
    <>
      {user && (
        <div className="text-center my-2 text-2xl font-bold">
          Welcome {user.name}
        </div>
      )}

      <Intro />
    </>
  );
};

export default Profile;
