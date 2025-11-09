import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const Testimonials = () => {
  const [swiperReady, setSwiperReady] = useState(false);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const testimonials = [
    { name: "John Doe", company: "Acme Corp", feedback: "Through Banke’s exclusive access, we secured a commercial space that has been consistently leased at premium rates." },
    { name: "Sarah Smith", company: "Acme Corp", feedback: "Through Banke’s exclusive access, we secured a commercial space that has been consistently leased at premium rates." },
    { name: "Michael Brown", company: "Acme Corp", feedback: "Through Banke’s exclusive access, we secured a commercial space that has been consistently leased at premium rates." },
    { name: "Emily Johnson", company: "Acme Corp", feedback: "Through Banke’s exclusive access, we secured a commercial space that has been consistently leased at premium rates." },
    { name: "David Wilson", company: "Acme Corp", feedback: "Through Banke’s exclusive access, we secured a commercial space that has been consistently leased at premium rates." },
  ];

  // Ensure Swiper initializes after refs exist
  useEffect(() => {
    setSwiperReady(true);
  }, []);

  return (
    <div className="w-full py-12 px-4 md:px-12 lg:px-20">
      <h2 className="text-3xl font-bold mb-8 ">Client Experiences</h2>

      {swiperReady && (
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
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
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white shadow-md border rounded-xl p-6 h-full flex flex-col justify-between">
                <p className="text-gray-700 mb-4">"{item.feedback}"</p>
                <h3 className="font-semibold text-lg text-gray-900">{item.name}</h3>
                <h4 className="font-thin text-gray-900">{item.company}</h4>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      {/* Arrows below */}
      <div className="flex justify-center gap-6 mt-6">
        <button ref={prevRef} className="bg-[#313131] hover:bg-red-500 text-white px-4 py-2 rounded-md">‹</button>
        <button ref={nextRef} className="bg-[#313131] hover:bg-red-500 text-white px-4 py-2 rounded-md">›</button>
      </div>
    </div>
  );
};

export default Testimonials;
