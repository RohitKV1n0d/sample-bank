import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import teamImg from "../assets/team.png";

const Team = () => {
  const [swiperReady, setSwiperReady] = useState(false);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const teamMembers = [
    { name: "John Doe", designation: "CEO", photo: teamImg },
    { name: "Jane Smith", designation: "CFO", photo: teamImg },
    { name: "Michael Johnson", designation: "COO", photo: teamImg },
    { name: "Emily Davis", designation: "CMO", photo: teamImg },
    { name: "Robert Wilson", designation: "CTO", photo: teamImg },
  ];

  useEffect(() => {
    setSwiperReady(true);
  }, []);

  return (
    <div className="w-full py-12 px-4 md:px-12 lg:px-20">
      <h2 className="text-3xl font-bold mb-4 ">Banke Capital Experts</h2>
      <p className=" text-gray-600 mb-8 max-w-2xl ">
        Meet the leadership team at Banke. Discover our experts driving real estate success across Dubai with strategic innovation and market expertise.
      </p>

      {swiperReady && (
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 4 } }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          className="pb-14"
        >
          {teamMembers.map((member, index) => (
            <SwiperSlide key={index}>
              <div className="bg-[#E1E1E1] border-2 border-[#707070] p-6 h-full flex flex-col items-center text-center">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mb-4 object-cover"
                />
                <h3 className="font-semibold text-lg text-gray-900">{member.name}</h3>
                <h4 className="font-thin text-gray-700">{member.designation}</h4>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      {/* Arrows */}
      <div className="flex justify-center gap-6 mt-6">
        <button ref={prevRef} className="bg-[#313131] hover:bg-red-500 text-white px-4 py-2 rounded-md">‹</button>
        <button ref={nextRef} className="bg-[#313131] hover:bg-red-500 text-white px-4 py-2 rounded-md">›</button>
      </div>
    </div>
  );
};

export default Team;
