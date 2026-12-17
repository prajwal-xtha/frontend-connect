import { Link } from "react-router-dom";
import { useAuth } from "../storage/auth";

function Navbar() {
  const { token } = useAuth();
  const { logout } = useAuth();

  return (
<>
    <div className="w-64 h-screen flex flex-col px-6 py-4 ">

{/* Logo */}
<div className="mb-8">
  <Link
    to="/"
    className="text-4xl  font-bold text-blue-700"
  >
    Facebook
  </Link>
</div>

{/* Navigation */}
<div className="flex flex-col gap-2 text-gray-400 ">

  <Link
    to="/"
    className="flex items-center px-4 py-3 
               font-bold  hover:text-white
               "
  >
    Home
  </Link>

  <Link
    to="/post"
    className="flex items-center font-bold px-4 py-3 hover:text-white"
  >
    Create Post
  </Link>

  <Link
    to="/profile"
    className="flex items-center font-bold px-4 py-3 hover:text-white"
  >
    Profile
  </Link>

</div>

{/* Push bottom section down */}
<div className="flex-1"></div>

{/* Bottom */}
<div className="flex flex-col gap-2 text-gray-400 font-bold">

  <Link
    to="/login"
    className="px-4 py-3 rounded-xl
               hover:bg-gray-900 hover:text-white transition"
  >
    Login
  </Link>

  <Link
    to="/register"
    className="px-4 py-3 rounded-xl
               hover:bg-gray-900 hover:text-white transition"
  >
    Register
  </Link>

  <button onClick={logout}
    className="text-left px-4 py-3 rounded-xl
               hover:bg-gray-900 hover:text-white transition"
  >
    Logout
  </button>

</div>

</div>  </>
  );
}

export default Navbar;
