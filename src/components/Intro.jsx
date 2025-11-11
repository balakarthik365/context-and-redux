import { useContext } from "react";
import UserContext from "../contextApi/UserContext";
const Intro = () => {
  const { user } = useContext(UserContext);
  if (!user)
    return (
      <div className="text-center text-red-900">
        Please login to see user intro
      </div>
    );

  return (
    <>
      {user && (
        <div className=" border border-green-950 rounded-lg">
          <div className="py-3 text-3xl font-bold text-center border-b">
            Intro
          </div>
          <div className="flex items-center justify-between gap-3 p-5">
            <div className="p-1">
              <h1 className="text-xl font-semibold">{user.name}</h1>
              <h1 className="text-md font-normal">{user.email}</h1>
            </div>
            <img
              src={user.img}
              alt=""
              className="h-24 w-24 object-cover rounded-full cursor-pointer"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Intro;
