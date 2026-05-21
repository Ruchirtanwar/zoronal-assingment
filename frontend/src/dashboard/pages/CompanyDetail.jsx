import React, { useState } from "react";
import { MapPin, Star } from "lucide-react";
import AddReviewForm from "../components/AddReviewForm.jsx";

const CompanyDetail = () => {
  const [openModal, setOpenModal] = useState(false);

  const reviews = [
    {
      id: 1,
      name: "Jorque Watson",
      date: "01-01-2022, 14:33",
      review:
        "Graffersid one of the best Company dolor sit amet, consectetur adipiscing elit. Congue netus feugiat elit suspendisse commodo. Pellentesque risus suspendisse mattis et massa. Ultrices ac at nibh et. Aliquam aliquam ultricies ac pulvinar eleifend duis.",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },

    {
      id: 2,
      name: "Jenny kole",
      date: "12-01-2022, 15:00",
      review:
        "Graffersid one of the best Company dolor sit amet, consectetur adipiscing elit.",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },

    {
      id: 3,
      name: "Ayush Patel",
      date: "12-01-2022, 15:00",
      review: "Graffersid one of the best Company in App Development",
      image: "https://randomuser.me/api/portraits/men/11.jpg",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-[#F7F7F7] px-[350px] pt-[122px] pb-[40px]">
      {/* Main Container */}
      <div className="w-[830px] bg-white rounded-[10px] shadow-[0px_2px_12px_rgba(0,0,0,0.05)] overflow-hidden">
        {/* Header */}
        <div className="px-[28px] pt-[16px] pb-[18px] border-b border-[#EAEAEA] flex justify-between">
          {/* Left */}
          <div className="flex gap-[18px]">
            {/* Logo */}
            <div className="w-[80px] h-[80px] bg-[#0B1245] rounded-[4px] flex items-center justify-center shrink-0">
              <h1 className="text-white text-[54px] font-bold leading-none">
                G
              </h1>
            </div>

            {/* Details */}
            <div>
              {/* Name */}
              <h1 className="text-[20px] font-semibold text-black leading-[24px]">
                Graffersid Web and App Development
              </h1>

              {/* Location */}
              <div className="flex items-center gap-[6px] mt-[8px] text-[#7B7B7B]">
                <MapPin size={14} />

                <p className="text-[14px] leading-none">
                  816, Shekhar Central, Manorama Ganj, AB road, New Palasia,
                  Indore (M.P.)
                </p>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-[10px] mt-[18px]">
                <span className="text-[16px] font-semibold leading-none">
                  4.5
                </span>

                {/* Stars */}
                <div className="flex items-center gap-[2px] text-[#F4B400]">
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />
                  <Star fill="currentColor" size={16} />

                  <Star fill="currentColor" size={16} className="opacity-30" />
                </div>

                <p className="text-[14px] font-medium text-black leading-none">
                  41 Reviews
                </p>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col items-end justify-between">
            {/* Date */}
            <p className="text-[12px] text-[#9A9A9A] leading-[15px] text-right">
              Founded on 01-01-2016
            </p>

            {/* Button */}
            <button
              onClick={() => setOpenModal(true)}
              className="w-[110px] h-[30px] rounded-[4px] bg-linear-to-b from-fuchsia-500 to-blue-700 text-white text-[13px] font-medium shadow-sm"
            >
              + Add Review
            </button>
          </div>
        </div>

        {/* Reviews */}
        <div className="px-[28px] pt-[18px] pb-[26px]">
          {/* Result */}
          <p className="text-[13px] text-[#9B9B9B] mb-[22px] leading-none">
            Result Found: {reviews.length}
          </p>

          {/* Review List */}
          <div className="space-y-[34px]">
            {reviews.map((item) => (
              <div key={item.id} className="flex justify-between gap-[28px]">
                {/* Left Content */}
                <div className="flex gap-[12px]">
                  {/* Avatar */}
                  <img
                    src={item.image}
                    alt=""
                    className="w-[40px] h-[40px] rounded-full object-cover shrink-0"
                  />

                  {/* Content */}
                  <div>
                    {/* Name */}
                    <h2 className="text-[16px] font-semibold text-black leading-none">
                      {item.name}
                    </h2>

                    {/* Date */}
                    <p className="text-[11px] text-[#A0A0A0] mt-[6px] leading-none">
                      {item.date}
                    </p>

                    {/* Review */}
                    <p className="max-w-[600px] text-[14px] text-[#5A5A5A] leading-[24px] mt-[14px]">
                      {item.review}
                    </p>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex items-start gap-[2px] text-[#F4B400] pt-[4px]">
                  <Star fill="currentColor" size={15} />
                  <Star fill="currentColor" size={15} />
                  <Star fill="currentColor" size={15} />
                  <Star fill="currentColor" size={15} />

                  <Star fill="currentColor" size={15} className="opacity-30" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {openModal && <AddReviewForm setOpenModal={setOpenModal} />}
    </div>
  );
};

export default CompanyDetail;
