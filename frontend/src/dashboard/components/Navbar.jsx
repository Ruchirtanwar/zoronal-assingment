import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full h-[74px] bg-white border-b border-[#E5E5E5] px-[64px] flex items-center justify-between shadow-sm">
      {/* Logo */}
      <Link to="/">
      <div className="w-[210px] h-[40px] flex items-center gap-[8px]">
        {/* Icon */}
        <div className="w-[40px] h-[40px] rounded-full bg-linear-to-b from-fuchsia-500 to-blue-700 flex items-center justify-center shrink-0">
          <span className="text-white text-[22px] leading-none">★</span>
        </div>
        {/* Text */}
        <h1 className="text-[24px] leading-none font-normal text-[#4B4B4B] whitespace-nowrap">
          Review
          <span className="text-[#7B14FF] font-normal">&</span>
          <span className="font-black text-black">RATE</span>
        </h1>
      </div>
      
      </Link>

      {/* Search Bar */}
      <div className="relative w-[384px] h-[37px]">
        <input
          type="text"
          placeholder="Search..."
          className="w-full h-full border border-[#D9D9D9] rounded-[5px] bg-white px-[16px] pr-[40px] text-[14px] text-[#4B4B4B] outline-none"
        />

        <button className="absolute right-[12px] top-1/2 -translate-y-1/2 text-[#A020F0] text-[18px] leading-none">
          ⌕
        </button>
      </div>

      {/* Auth Buttons */}
      <div className="flex items-center gap-[48px]">
        {/* SignUp */}
        <button className="w-[60px] h-[26px] text-[20px] font-normal text-black leading-none hover:text-purple-600 transition">
          SignUp
        </button>

        {/* Login */}
        <button className="w-[45px] h-[26px] text-[20px] font-normal text-black leading-none hover:text-purple-600 transition">
          Login
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
