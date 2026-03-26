import React from 'react'
import { Link } from 'react-router-dom'
import HomeHeroImage from '../assets/images/HomeHero.png'

const HomeHero = () => {
  return (
    <div data-layer="Container" className="Container w-[1440px] h-[757px] relative">
      <img data-layer="Image (Luxury bar atmosphere)" className="ImageLuxuryBarAtmosphere w-[1440px] h-[757px] left-0 top-0 absolute" src={HomeHeroImage} />
      <div data-layer="Container" className="Container w-[1440px] h-[757px] left-0 top-0 absolute bg-gradient-to-b from-neutral-900/80 via-neutral-900/60 to-neutral-900" />
      <div data-layer="Container" className="Container w-[1440px] h-[757px] left-0 top-0 absolute bg-gradient-to-r from-neutral-900/50 to-black/0" />
      
      <div data-layer="Group 12" className="Group12 w-[672px] h-72 absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div data-svg-wrapper data-layer="Container" className="Container left-[304px] top-0 absolute">
          <svg width="64" height="2" viewBox="0 0 64 2" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="63.986" height="1.98938" fill="#C9A96E"/>
          </svg>
        </div>
        <div data-layer="Elevate Your Pour." className="ElevateYourPour left-[58px] top-[33.99px] absolute text-center justify-start">
          <span className="text-white text-7xl font-medium font-['Playfair_Display'] leading-[82px]">Elevate Your </span>
          <span className="text-orange-300 text-7xl font-medium font-['Playfair_Display'] leading-[82px]">Pour.</span>
        </div>
        <div data-layer="Premium craft mixers for your home, and elite bar" className="PremiumCraftMixersForYourHomeAndEliteBar w-[578px] left-[47px] top-[147.99px] absolute text-center justify-start text-white/60 text-base font-normal font-['Poppins'] leading-6">Premium craft mixers for your home, and elite bar catering for your most exclusive events.</div>
        <div data-layer="Container" className="Container w-[672px] h-12 left-0 top-[227.99px] absolute inline-flex justify-center items-center gap-4">
          <Link to="/shop" data-layer="Button" className="Button w-48 h-12 relative bg-orange-300">
            <div data-layer="Shop the Range" className="ShopTheRange left-[32.98px] top-[14.99px] absolute text-center justify-start text-stone-950 text-xs font-medium font-['Poppins'] uppercase leading-5 tracking-[2.56px]">Shop the Range</div>
          </Link>
          <Link to="/contact" data-layer="Button" className="Button w-48 h-12 relative outline outline-1 outline-offset-[-1.10px] outline-white/30">
            <div data-layer="Book Bar Cartel's" className="BookBarCartelS left-[21px] top-[14.99px] absolute text-center justify-start text-orange-300 text-xs font-medium font-['Poppins'] uppercase leading-5 tracking-[2.56px]">Book Bar Cartel&apos;s</div>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HomeHero