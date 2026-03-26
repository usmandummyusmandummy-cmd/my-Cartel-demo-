





import React from 'react'
import bodyBackground from '../../assets/images/bodyBackground.png.png'
import EventRetailSection from './EventRetailSection'
import FeaturedProduct from '../../components/featuredProduct'
import Homebody from '../../components/Homebody'
import Bodybottom from '../../components/Bodybottom'
import BodyFooter from '../../components/BodyFooter'
import HomeHero from '../../components/HomeHero'
  

const Home = () => {
  return (
    <>    
    {/* <main
      className="relative w-full min-h-[90vh] bg-cover bg-center bg-no-repeat flex items-center justify-center px-4"
      style={{ backgroundImage: `url(${bodyBackground})` }}
    >

      <div className="max-w-[672px] text-white flex flex-col items-center text-center">

        <h1 className="font-['Playfair_Display'] font-medium 
        text-[36px] sm:text-[48px] md:text-[60px] lg:text-[72px]
        leading-tight md:leading-[70px] lg:leading-[82px] tracking-[-2px]">
          Elevate Your <span className="italic text-[#C9A96E]">Pour.</span>
        </h1>

        <p className="text-white/60 text-center leading-6 mt-6 max-w-[578px]">
          Premium craft mixers for your home, and elite bar catering for your most exclusive events.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <button className="px-9 py-3 bg-[#C9A96E] text-black font-medium rounded-md w-full sm:w-auto">
            Shop Mixers
          </button>

          <button className="px-9 py-3 border border-[#C9A96E] text-[#C9A96E] font-medium rounded-md w-full sm:w-auto">
            Book Event
          </button>
        </div>

      </div>

    </main> */}


      <HomeHero />
      <EventRetailSection />
      <FeaturedProduct />
      <Homebody />
      <Bodybottom />
      <BodyFooter />


</>

  )
}

export default Home