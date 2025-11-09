import React from 'react';
import advantageImg from "../assets/ad1.png"; 
import a1 from "../assets/a1.png";
import a2 from "../assets/a2.png";
import a3 from "../assets/a3.png";

const Advantage = () => {
  return (
    <div className="w-full relative">
      

      <div className="absolute top-0 left-0 h-[15rem] sm:h-[18rem] md:h-[20rem] lg:h-[22rem] w-1/2 bg-[#F2F2F2]"></div>
      

      <div className="relative flex flex-col md:flex-row w-full max-w-[1400px] mx-auto z-10"> 


        <div className="flex flex-col w-full md:w-1/2">
          

          <div className="p-6 sm:p-8 md:p-12 lg:p-16 pt-16 md:pt-20"> 
            <h1 className="font-bold text-2xl md:text-3xl lg:text-4xl mb-4 leading-snug">
              The Banke Advantage: <br className="sm:hidden" />
              A 360 Partner Solution
            </h1>

            <p className="text-gray-700 leading-relaxed">
              At Banke, we don’t just list properties — we create pathways to opportunity. Our exclusive projects reflect 
             <span className="font-bold text-black"> strategic selection, market foresight, and developer trust.</span>  With end-to-end support, from selection and financing 
              to leasing and management, we ensure your experience is seamless and rewarding.
            </p>
          </div>

          <div className="p-6 sm:p-8 md:p-12 lg:p-8 pt-8 md:pt-12">
            <p className="text-gray-700 leading-relaxed font-light">
              At Banke, we don't just list properties — we create pathways to opportunity. Our
              projects reflect strategic selection, market foresight & developer trust.
            </p>
          </div>
          


          <div className="flex justify-between items-start gap-4 p-6 sm:p-8 md:p-12 lg:p-14 pt-8 md:pt-12">

            <div className="flex flex-col items-center text-center w-1/3">
              {/* Added w-10 h-10 to resize the image */}
              <span className="mb-4">
                <img src={a1} alt="Sales Enablement Partner Icon" className="w-14 h-14" />
              </span>
              <p className="font-light">Sales Enablement Partner</p>
            </div>
            
            <div className="flex flex-col items-center text-center w-1/3">
              {/* Added w-10 h-10 to resize the image */}
              <span className="mb-4">
                <img src={a2} alt="360 Integrated Marketing Icon" className="w-14 h-14" />
              </span>
              <p className="font-light">360 degree Integrated Marketing Orchestration</p>
            </div>
            
            <div className="flex flex-col items-center text-center w-1/3">
              {/* Added w-10 h-10 to resize the image */}
              <span className="mb-4">
                <img src={a3} alt="Broker Network Icon" className="w-14 h-14" />
              </span>
              <p className="font-light">Wide Broker Network Engagement</p>
            </div>
          </div>
        </div>

        {/* Right Section: Image (md:w-1/2) */}
        <div className="w-full md:w-1/2 h-[350px] md:h-auto overflow-hidden">
          <img 
            src={advantageImg} 
            alt="Skyscrapers" 
            className="w-[80vh] h-[80vh] object-cover" 
          />
        </div>

      </div>
      
    </div>
  );
}

export default Advantage;