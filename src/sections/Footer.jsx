import React from "react";
import { FaCopyright, FaArrowUp } from "react-icons/fa6";
import { Link } from "react-scroll";

const Footer = () => {
  return (
    <>
      <div className="bg-black text-white p-5 text-center flex flex-col sm:flex-row sm:justify-center sm:items-center sm:gap-4">
  <div className="flex items-center gap-2 justify-center">
    <FaCopyright className="fill-yellow-500 size-5" />
    <span className="text-lg">Copyright 2025</span>
  </div>
  <p className="text-lg">Eashvar Homes</p>
  <p className="text-lg">All Rights Reserved</p>
</div>

      {/* Scroll to top button */}
      <div
        id="icon-box"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}

        className="bg-yellow-500 text-black p-3 rounded-full hover:bg-black hover:text-white cursor-pointer fixed lg:bottom-6 right-6 bottom-6"
      >
        
          <FaArrowUp className="size-4" />
        
      </div>
    </>
  );
};

export default Footer;
