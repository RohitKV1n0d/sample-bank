import React from 'react'
import Hero from '../components/Hero.jsx'
import hero1 from "../assets/hero1.jpg";
// import hero1 from "../assets/hero1.jpg";
import m1 from "../assets/m1.png";
import m2 from "../assets/m2.png";
import Header from '../components/Header.jsx';
import Type from '../components/Type.jsx';
import WhyUs from '../components/WhyUs.jsx';
import Advantage from '../components/Advantage.jsx';
import WhyPartenr from '../components/WhyPartenr.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Team from '../components/Team.jsx';
import ContactUs from '../components/ContactUs.jsx';

const Home = () => {
    const heading = (
    <span className="font-poppins">
      Where <span className="text-[#FFEE00]">Exclusivity</span> Meets Comfort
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
        <section className="w-full flex justify-center px-4 md:px-10 -mt-24 relative z-10">
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-6 max-w-6xl w-full border">
          <h2 className="text-2xl md:text-4xl font-semibold mb-4">
            Exclusive Projects, Only with Banke
          </h2>
        <div className='w-full flex flex-col md:flex-row md:items-center md:justify-between gap-6' >

          <p className="text-gray-600 leading-relaxed max-w-3xl text-1xl">
            Discover a curated portfolio of residential and commercial developments available exclusively 
            through Banke International Properties. From landmark addresses to investment-ready spaces, 
            our exclusive projects offer unmatched access, premium advantages, and long-term value.
          </p>

          <div className="mt-8 flex md:justify-end justify-center">
            <button className="border border-[#8E8E8E] text-black px-6 py-3 rounded-lg hover:bg-black hover:text-white transition-all">
              Register Your Interest Today
            </button>
          </div>
            </div>
        </div>
      </section>
      <Type
      img1={m2} 
      img2={m1}/>
      <WhyUs/>
      <Advantage/>
      <WhyPartenr/>
      <Testimonials/>
      <Team/>
      <ContactUs/>
    </div>
  )
}

export default Home