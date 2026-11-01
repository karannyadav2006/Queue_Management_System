import { Link, NavLink } from "react-router-dom";
import { Layers, Ticket, LogIn } from "lucide-react";
import { useDispatch } from "react-redux";
import { logoutUser } from "../Redux/userSlice";
import axios from "axios";


function Navbar() {
  const dispatch = useDispatch();
  const handleLogout = async () => {
  try {
    await axios.post(
      "http://localhost:5000/api/auth/logout",
      {},
      { withCredentials: true }
    );

    dispatch(logoutUser());
  } catch (error) {
    console.log(error);
  }
};
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="rounded-xl bg-blue-600 p-2 text-white">
            <Layers size={23} />
          </div>

          <span className="text-xl font-bold text-slate-900">
            QueueLess
          </span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm font-medium ${
                isActive ? "text-blue-600" : "text-slate-600"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/my-queue"
            className={({ isActive }) =>
              `flex items-center gap-1 text-sm font-medium ${
                isActive ? "text-blue-600" : "text-slate-600"
              }`
            }
          >
            <Ticket size={17} />
            <span className="hidden sm:inline">My Queue</span>
          </NavLink>

          <Link
            to="/login"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 sm:px-4"
          >
            <LogIn size={17} />
            Login
          </Link>

          <Link
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 sm:px-4"
          >
            <LogIn size={17} />
            Log Out
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;