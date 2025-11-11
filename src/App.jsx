import { useContext, useState } from "react";
import Intro from "./components/Intro";
import Login from "./components/Login";
import Profile from "./components/Profile";
import UserContext from "./contextApi/UserContext";
import Todos from "./components/Todos";
import Counter from "./components/Counter";
import Navbar from "./components/Navbar";
import { Routes } from "react-router";
import { Route } from "react-router";
import MarkedImportant from "./components/MarkedImportant";

function App() {
  const { setUser } = useContext(UserContext);
  const [logged, setLogged] = useState(false);

  const logoutHandler = () => {
    setUser(null);
    setLogged(false);
  };
  const loginHandler = () => {
    setLogged(true);
    setUser({
      name: "John Doe",
      email: "abc@gmail.com",
      img: "https://images.unsplash.com/photo-1543965860-82ed7d542cc4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHVzZXJ8ZW58MHwwfDB8fHwy&auto=format&fit=crop&q=60&w=600",
    });
  };
  return (
    <>
      <div className="container">
        {/* <div className="max-w-xl mx-auto">
          <div className="flex items-center justify-center gap-5 my-10">
            <h3 className="text-3xl">Context API</h3>

            <button
              className="bg-blue-500 text-white px-3 py-1 rounded-lg cursor-pointer"
              onClick={!logged ? loginHandler : logoutHandler}
            >
              {!logged ? "Login" : "Logout"}
            </button>
          </div>
          <Profile />
        </div> */}
        <Navbar />
        <Routes>
          <Route path="/" element={<Todos />} />
          <Route path="/important" element={<MarkedImportant />} />
        </Routes>
        {/* <Counter /> */}
      </div>
    </>
  );
}

export default App;
