import profile from "../assets/circle-user-solid.png";
import search from "../assets/magnifying-glass-solid.png";
import cart from "../assets/cart-shopping-solid.png";

import { CounterContext } from "./counter";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Search from "./Search";

function NavBar() {
  const { cartNo } = useContext(CounterContext);

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    navigate("/login");
  };

  return (
    <>
      <div className="navbar bg-base-100 shadow-sm fixed top-0 z-50 w-full bg-white">
        {/* LEFT - MENU */}
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="black"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h7"
                />
              </svg>
            </div>

            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow text-gray-100"
            >
              <li>
                <Link to="/">Home</Link>
              </li>

              <li>
                <Link to="/products">Products</Link>
              </li>

              <li>
                {currentUser ? (
                  <button onClick={handleLogout}>Logout</button>
                ) : (
                  <Link to="/login">Sign in</Link>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* CENTER - LOGO */}
        <div className="navbar-center">
          <Link to="/" className="btn btn-ghost text-xl">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHVDExDG9lslPFXYLAVl8t_PGyZMif3l-H-eYoxbnKiw&s"
              alt="Logo"
              className="w-20 h-auto"
            />
          </Link>
        </div>

        {/* RIGHT */}
        <div className="navbar-end gap-1">
          {/* SEARCH */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="btn btn-ghost btn-circle"
          >
            <img src={search} alt="Search" className="h-5 w-5" />
          </button>

          {/* CART */}
          <Link to="/ShoppingCart" className="btn btn-ghost btn-circle">
            <div className="indicator">
              <img src={cart} alt="Cart" className="h-5 w-5" />

              <span className="badge badge-xs badge-primary indicator-item">
                {cartNo}
              </span>
            </div>
          </Link>
        </div>
      </div>

      {/* SEARCH COMPONENT */}
      {isSearchOpen && <Search closeSearch={() => setIsSearchOpen(false)} />}
    </>
  );
}

export default NavBar;
