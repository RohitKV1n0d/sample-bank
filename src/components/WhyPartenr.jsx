import React from "react";
import bgImg from "../assets/Base.png"; 

const WhyPartenr = () => {
  const cards = [
    {
      title: " 50B+",
      desc: "Portfolio Value"
    },
    {
      title: "200+",
      desc: "Broker Network"
    },
    {
      title: "13+",
      desc: "Years of Expertise"
    },
    {
      title: "2,000+",
      desc: "Exclusive Listings"
    },
  ];

  return (
    <div
      className="w-full bg-cover bg-center relative py-16 px-6 md:px-12 lg:px-20"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      
      <div className="absolute inset-0 bg-black/80"></div>

      
      <div className="relative max-w-6xl mx-auto text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">
          Why Partner With Us
        </h2>

        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="border p-6 h-[30vh]  flex flex-col justify-center items-center text-center hover:bg-[#8e732b] transition text-white"
            >
              <h3 className="text-xl font-semibold mb-3 text-[#FFC400] ">{card.title}</h3>
              <p className="font-thin leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyPartenr;
