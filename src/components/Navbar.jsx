import { useSelector } from "react-redux";

import { Link } from "react-router";
const Navbar = () => {
  const items = useSelector((state) => state.markAsImportant.total);

  return (
    <div className="sticky top-0 bg-white p-3 border-b border-neutral-400 flex items-center justify-between">
      <Link to="/">
        <h1 className="font-bold text-2xl">Task Manager</h1>
      </Link>
      <Link to="/important">
        <button className="font-bold text-sm bg-violet-600 text-white py-2 px-4 rounded-md hover:bg-violet-800 hover:cursor-pointer hover:shadow-md">
          Marked As Important: {items}
        </button>
      </Link>
    </div>
  );
};

export default Navbar;
