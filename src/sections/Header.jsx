import React, { useState } from "react";
import { FaXmark, FaBars } from "react-icons/fa6";
import { HashLink } from "react-router-hash-link"; // ✅ Use HashLink instead of Link

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navItems = [
    { link: "Home", path: "/#hero" },
    { link: "About", path: "/#about" },
    { link: "Services", path: "/#services" },
    { link: "Projects", path: "/#projects" },
    { link: "Contact", path: "/#contact" },
  ];

  return (
    <nav className="w-full flex bg-white justify-between items-center gap-1 lg:px-16 px-6 py-4 sticky top-0 z-50">
      <h1 className="text-black md:text-4xl text-3xl font-bold font-serif">
        EASHVAR <span className="text-yellow-500 italic">HOMES</span>
      </h1>

      {/* Desktop Menu */}
      <ul className="lg:flex justify-center items-center gap-6 hidden">
        {navItems.map(({ link, path }) => (
          <HashLink
            key={path}
            smooth // ✅ enables smooth scrolling
            to={path}
            className="text-black uppercase font-bold cursor-pointer p-3 rounded-full hover:bg-yellow-500 hover:text-black text-[15px]"
          >
            {link}
          </HashLink>
        ))}
      </ul>

      <HashLink
        to="/#contact"
        smooth
        scroll={(el) => {
          const yOffset = -80;
          const y =
            el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: "smooth" });
        }}
        className="bg-yellow-500 hover:bg-black hover:text-white text-black px-10 py-3 rounded-full font-semibold transform hover:scale-105 transition-transform duration-300 cursor-pointer md:flex hidden"
      >
        REACH US
      </HashLink>

      {/* Mobile Menu */}
      <div
        className="flex justify-between items-center lg:hidden mt-3"
        onClick={toggleMenu}
      >
        {isMenuOpen ? (
          <FaXmark className="text-yellow-500 text-3xl cursor-pointer" />
        ) : (
          <FaBars className="text-yellow-500 text-3xl cursor-pointer" />
        )}
      </div>

      {/* Mobile Dropdown */}
      <div
        className={`${
          isMenuOpen ? "flex" : "hidden"
        } w-full h-fit bg-yellow-500 p-4 absolute top-[72px] left-0`}
        onClick={closeMenu}
      >
        <ul className="flex flex-col justify-center items-center gap-2 w-full">
          {navItems.map(({ link, path }) => (
            <HashLink
              key={path}
              smooth
              to={path}
              className="text-black uppercase font-semibold cursor-pointer p-2 rounded-lg hover:bg-black hover:text-white w-full text-center"
            >
              {link}
            </HashLink>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Header;
