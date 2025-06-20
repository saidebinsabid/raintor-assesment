import React from "react";
import { BsArrowRightCircle } from "react-icons/bs";
import ThemeToggle from "./ThemeToggle";
import { Link } from "react-scroll";
import "../Components/Navlink.css";

const Navbar = () => {
  const navItems = [
    { to: "home", label: "Home" },
    { to: "skill", label: "About" },
    { to: "workedon", label: "Portfolio" },
    { to: "contact", label: "Blog" },
    { to: "feed", label: "User Feed" },
  ];

  const renderLinks = navItems.map((item) => (
    <li key={item.to}>
      <Link
        to={item.to}
        smooth={true}
        duration={500}
        spy={true}
        offset={-80}
        activeClass="active"
        className="cursor-pointer"
      >
        {item.label}
      </Link>
    </li>
  ));

  return (
    <div className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-gray-900/80">
      <div className="w-11/12 mx-auto rounded-b-2xl py-5 navbar bg-transparent shadow-sm dark:text-white flex justify-between">
        <div className="navbar-start">
          <a className="btn btn-ghost text-xl">DEVLOP.ME</a>
        </div>

        <div className="navbar-end hidden lg:flex items-center">
          <ul className="menu-horizontal px-1 flex gap-6 flex-grow">
            <li>
              <ThemeToggle />
            </li>
            {renderLinks}
          </ul>
          <div className="relative flex items-center border-2 px-2 py-3 rounded-full cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition">
            <BsArrowRightCircle
              className="absolute left-0 text-black dark:text-white"
              size={35}
            />
            <h1 className="pl-8 font-semibold text-black dark:text-white">
              Start Project
            </h1>
          </div>
        </div>

        <div className="lg:hidden flex items-center mr-2 gap-2">
          <ThemeToggle />
          <div className="dropdown relative">
            <div tabIndex={0} role="button" className="btn btn-ghost p-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content absolute right-0 mt-3.5 w-40 bg-base-100 rounded-box p-2 shadow z-10 dark:bg-gray-900 dark:text-white"
            >
              {renderLinks}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
