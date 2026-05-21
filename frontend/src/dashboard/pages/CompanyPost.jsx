import React from "react";
import { companiesData } from "./CompanyData.js";
import CompanyCard from "../components/CompanyCard.jsx";

const CompanyListing = () => {
  return (
    <div className="w-full bg-[#F7F7F7] px-[240px] pt-[34px] pb-[40px]">
      
      {/* Result */}
      <p className="text-[#8A8A8A] text-[16px] font-normal leading-none mb-[18px]">
        Result Found: {companiesData.length}
      </p>

      {/* Cards */}
      <div className="flex flex-col gap-[22px]">
        {companiesData.map((company) => (
          <CompanyCard
            key={company.id}
            company={company}
          />
        ))}
      </div>
    </div>
  );
};

export default CompanyListing;