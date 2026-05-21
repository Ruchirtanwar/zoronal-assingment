import { Star, X } from "lucide-react";

const AddReviewForm = ({ setOpenModal }) => {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      
      {/* Modal */}
      <div className="relative w-[404px] bg-white rounded-[30px] px-[20px] pt-[22px] pb-[28px] overflow-hidden">
        
        {/* Decorative Circles */}
        <div className="absolute top-[-58px] left-[20px] w-[120px] h-[120px] bg-[#D8BDF8] rounded-full"></div>

        <div className="absolute top-[-8px] left-[-42px] w-[110px] h-[110px] bg-linear-to-b from-fuchsia-500 to-blue-700 rounded-full"></div>

        {/* Close Button */}
        <button
          onClick={() => setOpenModal(false)}
          className="absolute top-[18px] right-[18px] w-[20px] h-[20px] flex items-center justify-center"
        >
          <X
            size={20}
            strokeWidth={2}
          />
        </button>

        {/* Heading */}
        <h1 className="text-[22px] font-bold text-black text-center mt-[56px] leading-none">
          Add Review
        </h1>

        {/* Form */}
        <div className="mt-[34px] space-y-[18px]">
          
          {/* Full Name */}
          <div>
            <label className="block text-[14px] text-[#6B7280] leading-none mb-[8px]">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter"
              className="w-full h-[38px] border border-[#D5D5D5] rounded-[5px] px-[14px] text-[14px] outline-none placeholder:text-[#B6B6B6]"
            />
          </div>

          {/* Subject */}
          <div>
            <label className="block text-[14px] text-[#6B7280] leading-none mb-[8px]">
              Subject
            </label>

            <input
              type="text"
              placeholder="Enter"
              className="w-full h-[38px] border border-[#D5D5D5] rounded-[5px] px-[14px] text-[14px] outline-none placeholder:text-[#B6B6B6]"
            />
          </div>

          {/* Review */}
          <div>
            <label className="block text-[14px] text-[#6B7280] leading-none mb-[8px]">
              Enter your Review
            </label>

            <textarea
              rows="5"
              placeholder="Description"
              className="w-full h-[106px] border border-[#D5D5D5] rounded-[5px] px-[14px] py-[12px] text-[14px] outline-none resize-none placeholder:text-[#B6B6B6]"
            />
          </div>

          {/* Rating */}
          <div className="pt-[6px]">
            
            <h2 className="text-[20px] font-bold text-black leading-none mb-[18px]">
              Rating
            </h2>

            <div className="flex items-center justify-between">
              
              {/* Stars */}
              <div className="flex items-center gap-[6px] text-[#F4B400]">
                
                <Star fill="currentColor" size={18} />
                <Star fill="currentColor" size={18} />
                <Star fill="currentColor" size={18} />
                <Star fill="currentColor" size={18} />

                <Star
                  fill="currentColor"
                  size={18}
                  className="opacity-25"
                />
              </div>

              {/* Text */}
              <p className="text-[14px] text-[#6B7280] leading-none">
                Satisfied
              </p>
            </div>
          </div>

          {/* Button */}
          <div className="flex justify-center pt-[8px]">
            
            <button className="w-[84px] h-[36px] rounded-[5px] bg-linear-to-b from-fuchsia-500 to-blue-700 text-white text-[15px] font-medium shadow-md">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddReviewForm;