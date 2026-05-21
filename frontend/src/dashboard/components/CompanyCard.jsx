import React from "react";
import { MapPin, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CompanyCard = ({ company }) => {
  const navigate = useNavigate();

  return (
    <div className="w-[1064px] h-[142px] bg-white rounded-[14px] shadow-[0px_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0px_4px_16px_rgba(0,0,0,0.08)] transition px-[16px] flex items-center justify-between">
      
      {/* Left Section */}
      <div className="flex items-center gap-[18px]">
        
        {/* Logo */}
        <div
          className="w-[80px] h-[80px] rounded-[4px] flex items-center justify-center overflow-hidden shrink-0"
          style={{ backgroundColor: company.logoBg }}
        >
          <img
            src={company.logo}
            alt={company.name}
            className="w-[80px] h-[80px] object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center">
          
          {/* Company Name */}
          <h2 className="max-w-[520px] text-[20px] font-semibold text-black leading-[24px]">
            {company.name}
          </h2>

          {/* Location */}
          <div className="flex items-center gap-[6px] mt-[6px] text-[#7A7A7A]">
            <MapPin
              size={14}
              strokeWidth={2}
            />

            <p className="max-w-[520px] text-[14px] leading-none truncate">
              {company.location}
            </p>
          </div>

          {/* Ratings */}
          <div className="flex items-center gap-[10px] mt-[16px]">
            
            {/* Rating */}
            <span className="text-[16px] font-semibold text-black leading-none">
              {company.rating}
            </span>

            {/* Stars */}
            <div className="flex items-center gap-[2px] text-[#F4B400]">
              <Star fill="currentColor" size={16} />
              <Star fill="currentColor" size={16} />
              <Star fill="currentColor" size={16} />
              <Star fill="currentColor" size={16} />

              <Star
                fill="currentColor"
                size={16}
                className="opacity-30"
              />
            </div>

            {/* Reviews */}
            <p className="text-[14px] font-medium text-[#2F2F2F] leading-none">
              {company.reviews} Reviews
            </p>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="h-full flex flex-col items-end justify-between py-[18px]">
        
        {/* Date */}
        <p className="text-[12px] text-[#9A9A9A] leading-[15px] text-right">
          Founded on {company.date}
        </p>

        {/* Button */}
        <button
          onClick={() =>
            navigate(`/company`)
          }
          className="w-[113px] h-[37px] rounded-[5px] bg-[#2F2F2F] hover:bg-black text-white text-[14px] font-medium transition"
        >
          Detail Review
        </button>
      </div>
    </div>
  );
};

export default CompanyCard;