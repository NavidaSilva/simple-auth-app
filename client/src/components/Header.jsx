import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const { currentUser } = useSelector((state) => state.user);

  return (
    <header className="bg-slate-200">
      <div className="flex justify-between items-center max-w-6xl mx-auto p-3">
        {/* Logo / Home */}
        <Link to="/">
          <h1 className="font-bold text-lg">Auth App</h1>
        </Link>

        {/* Navigation */}
        <ul className="flex items-center gap-4">
          <Link to="/">
            <li className="hover:underline">Home</li>
          </Link>
          <Link to="/about">
            <li className="hover:underline">About</li>
          </Link>

          {/* Conditional Sign In / Profile */}
          {currentUser ? (
            <Link to="/profile">
              <img
                src={
                  currentUser?.profilePicture?.startsWith("http")
                    ? currentUser.profilePicture
                    : `http://localhost:3000${currentUser.profilePicture}`
                }
                alt="profile"
                className="h-7 w-7 rounded-full object-cover border border-gray-300"
              />
            </Link>
          ) : (
            <Link to="/sign-in">
              <li className="hover:underline">Sign In</li>
            </Link>
          )}
        </ul>
      </div>
    </header>
  );
};

export default Header;
