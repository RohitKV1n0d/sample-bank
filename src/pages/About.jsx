import React from 'react'
import Header from '../components/Header'
import hero1 from "../assets/hero1.jpg";
import Hero from '../components/Hero';


const About = () => {
    const heading = (
    <span className="font-poppins">
      Signature Developments, <br />Only Accessible Through Banke
    </span>
  );
  return (
    <div> 
        <Header/>
        <Hero
        image={hero1} 
       heading={heading}
        // subheading="Find your dream home with us."
        showBottomOverlay={true}
        />
    </div>
  )
}

export default About