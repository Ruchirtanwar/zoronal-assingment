import { MapPin, CalendarDays, X } from "lucide-react";

const AddCompanyForm = ({ setOpenModal }) => {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      {/* Modal */}
      <div className="relative w-[493px] bg-white rounded-[30px] px-[34px] pt-[34px] pb-[38px] overflow-hidden">
        {/* Decorative Circle */}
        <div className="absolute top-[-60px] left-[18px] w-[155px] h-[155px] bg-[#D8BDF8] rounded-full"></div>

        <div className="absolute top-[-8px] left-[-40px] w-[115px] h-[115px] bg-linear-to-b from-fuchsia-500 to-blue-700 rounded-full"></div>

        {/* Close Button */}
        <button
          onClick={() => setOpenModal(false)}
          className="absolute top-[24px] right-[24px] w-[24px] h-[24px] flex items-center justify-center cursor-pointer"
        >
          <X size={24} strokeWidth={2.2} />
        </button>

        {/* Heading */}
        <h2 className="text-[40px] font-bold text-black text-center leading-[36px] mt-[38px] mb-[34px]">
          Add
          <br />
          Company
        </h2>

        {/* Form */}
        <div className="space-y-[26px]">
          {/* Company Name */}
          <div>
            <label className="block text-[16px] text-[#3D3D3D] leading-[20px] mb-[10px]">
              Company
              <br />
              name
            </label>

            <input
              type="text"
              placeholder="Enter..."
              className="w-full h-[46px] border border-[#D5D5D5] rounded-[5px] px-[18px] text-[15px] outline-none placeholder:text-[#B1B1B1]"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-[16px] text-[#3D3D3D] leading-none mb-[10px]">
              Location
            </label>

            <div className="relative">
              <input
                type="text"
                placeholder="Select Location"
                className="w-full h-[46px] border border-[#D5D5D5] rounded-[5px] px-[18px] pr-[48px] text-[15px] outline-none placeholder:text-[#B1B1B1]"
              />

              <MapPin
                size={20}
                className="absolute right-[16px] top-1/2 -translate-y-1/2 text-[#6E7691]"
              />
            </div>
          </div>

          {/* Founded On */}
          <div>
            <label className="block text-[16px] text-[#3D3D3D] leading-none mb-[10px]">
              Founded on
            </label>

            <div className="relative">
              <input
                type="text"
                placeholder="DD/MM/YYYY"
                className="w-full h-[46px] border border-[#D5D5D5] rounded-[5px] px-[18px] pr-[48px] text-[15px] outline-none placeholder:text-[#B1B1B1]"
              />

              <CalendarDays
                size={20}
                className="absolute right-[16px] top-1/2 -translate-y-1/2 text-[#6E7691]"
              />
            </div>
          </div>

          {/* City */}
          <div>
            <label className="block text-[16px] text-[#3D3D3D] leading-none mb-[10px]">
              City
            </label>

            <input
              type="text"
              placeholder="Enter city"
              className="w-full h-[46px] border border-[#D5D5D5] rounded-[5px] px-[18px] text-[15px] outline-none placeholder:text-[#B1B1B1]"
            />
          </div>

          {/* Button */}
          <div className="flex justify-center pt-[14px]">
            <button
              onClick={() => console.log("button clicked")}
              className="w-[128px] h-[46px] rounded-[6px] bg-linear-to-b from-fuchsia-500 to-blue-700 text-white text-[18px] font-semibold shadow-[0px_4px_10px_rgba(0,0,0,0.18)]"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCompanyForm;
