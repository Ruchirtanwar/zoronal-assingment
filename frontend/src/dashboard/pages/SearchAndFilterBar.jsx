import { useState } from "react";
import { MapPin, ChevronDown } from "lucide-react";
import AddCompanyForm from "../components/AddCompanyForm.jsx";
import CompanyListing from "./CompanyPost.jsx";

const SearchAndFilterBar = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="w-full bg-[#F7F7F7] min-h-screen">
      {/* Filter Section */}
      <div className="w-full px-[142px] pt-[34px]">
        {/* Top Controls */}
        <div className="flex items-end justify-between border-b border-[#E4E4E4] pb-[28px]">
          {/* Left Controls */}
          <div className="flex items-end gap-[18px]">
            {/* Select City */}
            <div>
              <label className="block text-[14px] text-[#4B4B4B] mb-[8px] leading-none">
                Select City
              </label>

              <div className="relative w-[413px] h-[37px]">
                <input
                  type="text"
                  value="Indore, Madhya Pradesh, India"
                  readOnly
                  className="w-full h-full border border-[#D9D9D9] rounded-[5px] bg-white px-[16px] pr-[42px] text-[16px] text-black outline-none"
                />

                <MapPin
                  size={18}
                  className="absolute right-[14px] top-1/2 -translate-y-1/2 text-[#A020F0]"
                />
              </div>
            </div>

            {/* Find Company */}
            <button className="w-[146px] h-[37px] rounded-[5px] bg-linear-to-b from-fuchsia-500 to-blue-700 text-white text-[16px] font-medium leading-none shadow-md">
              Find Company
            </button>

            {/* Add Company */}
            <button
              onClick={() => setOpenModal(true)}
              className="w-[146px] h-[37px] rounded-[5px] bg-linear-to-b from-fuchsia-500 to-blue-700 text-white text-[16px] font-medium leading-none shadow-md"
            >
              + Add Company
            </button>
          </div>

          {/* Sort */}
          <div>
            <label className="block text-[14px] text-[#4B4B4B] mb-[8px] leading-none">
              Sort:
            </label>

            <div className="relative w-[154px] h-[37px]">
              <select className="w-full h-full border border-[#D9D9D9] rounded-[5px] bg-white px-[16px] text-[15px] appearance-none outline-none">
                <option>Name</option>
                <option>Average</option>
                <option>Rating</option>
              </select>
              <ChevronDown
                size={18}
                className="absolute right-[12px] top-1/2 -translate-y-1/2 pointer-events-none text-black"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Company Listing */}
      <div className="pt-[18px]">
        <CompanyListing />
      </div>

      {/* Modal */}
      {openModal && <AddCompanyForm setOpenModal={setOpenModal} />}
    </div>
  );
};

export default SearchAndFilterBar;
