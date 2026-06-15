import { useState, useEffect } from "react";
import { navLinks } from "../constant/index";
import logo from "../assets/logo.svg";

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={` w-full flex items-center py-6 px-6 sm:px-16 fixed top-0 z-50 transition-all duration-300  mx-auto 
        ${
          scrolled
            ? " backdrop-blur-md shadow-lg shadow-black/30"
            : "bg-transparent"
        }`}
    >
      {/* Logo */}
      <div className="flex flex-1 items-center gap-2">
        <img src={logo} alt="logo" className="w-31 h-8 object-contain" />
      </div>

      {/* Desktop Links */}
      <ul className="hidden sm:flex list-none gap-8">
        {navLinks.map((nav, idx) => (
          <li
            key={nav.id}
            className={`cursor-pointer text-sm font-medium transition-colors duration-200 link-hover animate-fade-in ${
              active === nav.title
                ? "text-cyan-400"
                : "text-gray-300 hover:text-white"
            }`}
            onClick={() => setActive(nav.title)}
            style={{ animationDelay: `${0.2 + idx * 0.1}s` }}
          >
            <a href={`#${nav.id}`}>{nav.title}</a>
          </li>
        ))}
      </ul>

      {/* Mobile Toggle */}
      <div className="sm:hidden flex items-center">
        <button
          onClick={() => setToggle(!toggle)}
          className="text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          {toggle ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>

        {/* Mobile Menu */}
        {toggle && (
          <div className="absolute top-16 right-6 w-48 rounded-xl card-gradient p-4 flex flex-col gap-3 z-50 animate-scale-in">
            {navLinks.map((nav) => (
              <a
                key={nav.id}
                href={`#${nav.id}`}
                className={`text-sm font-medium transition-colors ${
                  active === nav.title ? "text-cyan-400" : "text-gray-300"
                }`}
                onClick={() => {
                  setActive(nav.title);
                  setToggle(false);
                }}
              >
                {nav.title}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
