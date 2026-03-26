import React from 'react'
import OurStoryHero from '../../assets/images/OurStoryHero.png'

const OurStoryHeroSection = () => {
  return (
  <>
  <div className="w-full h-[300px] sm:h-[360px] md:h-[420px] lg:h-96 relative overflow-hidden">
  
  {/* Background */}
  <div className="absolute inset-0">
    <img
      src={OurStoryHero}
      alt="hero"
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/70 via-neutral-900/50 to-neutral-900" />
  </div>

  {/* Content */}
  <div className="relative w-full h-full flex items-center justify-center">
    
    <div className="
      relative 
      w-full max-w-[736px] 
      px-4 sm:px-6 md:px-8 
      text-center
      lg:absolute lg:left-[352px] lg:top-[81px]
    ">
      
      {/* Line */}
      <div className="
        flex justify-center mb-4
        lg:absolute lg:left-[336px] lg:top-[80px]
      ">
        <div className="w-16 h-[2px] bg-[#C9A96E]"></div>
      </div>

      {/* Heading */}
      <h1 className="
        text-2xl sm:text-3xl md:text-4xl lg:text-5xl 
        font-medium leading-tight font-['Playfair_Display']
        lg:absolute lg:left-[77px] lg:top-[113.99px]
      ">
        <span className="text-white">More Than Just </span>
        <span className="text-orange-300">a Drink.</span>
      </h1>

      {/* Paragraph */}
      <p className="
        mt-4 sm:mt-6
        text-sm sm:text-base md:text-lg 
        text-white/50 leading-relaxed
        max-w-xl mx-auto
        lg:absolute lg:w-[576px] lg:left-[80px] lg:top-[209.99px]
      ">
        We&apos;re a collective of dreamers, mixologists, and perfectionists
        building something extraordinary — one pour at a time.
      </p>

    </div>
  </div>
</div>
  </>
  )
}

export default OurStoryHeroSection