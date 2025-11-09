
import React from 'react'

const Hero = ({ image, heading, subheading, showBottomOverlay }) => {
  return (
    <div className="relative w-full h-[80vh]">
        <img 
        src={image} 
        alt="Hero" 
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 flex flex-col justify-center items-center text-white bg-black/40 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-poppins">{heading}</h1>
        <p className="text-lg md:text-2xl mt-3">{subheading}</p>
      </div>
      {showBottomOverlay && (
        <div className="absolute bottom-0 left-0 w-full h-[200px] bg-gradient-to-t from-white/50 to-transparent"></div>
      )}
    </div>
  )
}

export default Hero