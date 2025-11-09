import React from "react";
import w1 from "../assets/w1.png";
import w2 from "../assets/w2.png";
import w3 from "../assets/w3.png";
import w4 from "../assets/w4.png";

const WhyUs = () => {
  const cards = [
    {
      img: w1,
      title: "Priority Access",
      text: "Be among the first to secure prime opportunities before they reach the open market.",
    },
    {
      img: w2,
      title: "Residential & Commercial Choices",
      text: "From signature residences to Grade A office towers, our exclusives span both lifestyle and business.",
    },
    {
      img: w3,
      title: "Capital Growth & ROI",
      text: "Each project is selected for sustainable appreciation and strong rental demand.",
    },
    {
      img: w4,
      title: "Trusted Developer Partnerships",
      text: "We bring you projects backed by leading developers, ensuring reliability and transparency.",
    },
  ];

  return (
    <div className="w-full py-16">

      
      {/* <div className="bg-[#F2F2F2] inline-block px-4 py-4 ml-0 h-[20vh] w-[40vh]"> */}
        <h2 className="font-bold text-lg  md:text-3xl lg:text-4xl mb-10 px-6 md:px-12 lg:px-16">Why Banke Capital</h2>
      {/* </div> */}

      
      <div className="px-6 md:px-12 lg:px-16 mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <div 
              key={index}
              className="flex flex-col items-center text-center p-6 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition"
            >
              <img src={card.img} alt={card.title} className="w-16 h-16 object-contain mb-4" />
              <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
              <p className="text-sm text-gray-500">{card.text}</p>
            </div>
          ))}
        </div>
      </div>

    </div>

  );
};

export default WhyUs;
