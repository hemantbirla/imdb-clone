import React from "react";
import { Link } from "react-router-dom";

import Logo from "../assets/image.png";

function Navbar() {
  return (
    <div className="flex border border-gray-200 space-x-8 items-center pl-3 py-4">
      <img className="w-[50px]" src={Logo} alt="" />
      <Link to="/" className="text-blue-500 text-3xl font-bold">
        Movies
      </Link>
      <Link to="/watchlist" className="text-blue-500 text-3xl font-bold">
        Watchlist
      </Link>
    </div>
  );
}

export default Navbar;
