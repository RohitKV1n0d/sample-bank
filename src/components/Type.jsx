import React from "react";

const Type = ({ img1, img2 }) => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2">

      
      <div className="relative w-full h-[600px]">
        <img 
          src={img1} 
          alt="Showcase 1" 
          className="w-full h-full object-cover "
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute top-[7.5rem] right-0 text-black bg-white max-w-xs p-4 z-10">
          <h3 className="text-2xl font-semibold">Residential</h3>
          <p className="text-sm mt-2 font-Montserrat font-light">
            Premium office spaces and retail opportunities positioned in Dubai’s most dynamic business districts.
          </p>
          {/* <div className="text-sm mt-2 border-2 border-black"> */}
          <button className="text-sm mt-2 border border-gray-300 p-2 ">
            <p className="font-montserrat font-light">
                VIEW MORE
                </p>
                </button>
          {/* </div> */}
        </div>
      </div>

      
      <div className="relative w-full h-[600px]">
        <img 
          src={img2} 
          alt="Showcase 2" 
          className="w-full h-full object-cover "
        />
        <div className="absolute inset-0 bg-black/30 "></div>
        <div className="absolute bottom-[8rem] left-0  text-black bg-white max-w-xs p-4 z-10">
          <h3 className="text-2xl font-semibold font-poppins">Commercial</h3>
          <p className="text-sm mt-2 font-Montserrat font-light">
            Premium office spaces and retail opportunities positioned in Dubai’s most dynamic business districts.
          </p>
          {/* <div className="text-sm mt-2 border-2 border-black"> */}
          <button className="text-sm mt-2 border border-gray-300 p-2 ">
            <p className="font-montserrat font-light">
                VIEW MORE
                </p>
                </button>
          {/* </div> */}
        </div>
      </div>

    </div>
  );
};

export default Type;
