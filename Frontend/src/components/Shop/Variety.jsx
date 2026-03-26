import React, { useState } from 'react';
import { categories } from '../../data/products';

const Variety = ({ onCategoryChange }) => {
  const [activeCategory, setActiveCategory] = useState('cocktail-bases');

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    onCategoryChange(categoryId);
  };

  const getCategoryPosition = (index) => {
    const positions = [5, 215.06, 408.06, 604.06];
    return positions[index] || 0;
  };

  const getActiveIndicatorPosition = () => {
    const activeIndex = categories.findIndex(cat => cat.id === activeCategory);
    return getCategoryPosition(activeIndex);
  };

  return (
    <div data-layer="section" className="Section w-full pl-4 sm:pl-6 md:pl-8 lg:pl-44 pr-4 sm:pr-6 md:pr-8 lg:pr-36 pb-[1.30px] bg-neutral-900 border-b-[1.30px] border-white/5 inline-flex flex-col justify-start items-start">
      <div data-layer="div" className="Div self-stretch h-16 relative overflow-hidden">
        {/* Alcoholic Range */}
        <div
          data-layer="Alcoholic Range"
          className={`AlcoholicRange absolute top-[23.28px] text-center justify-start text-sm font-medium font-['Poppins'] uppercase leading-5 tracking-wider cursor-pointer hover:text-orange-300 transition-colors ${
            activeCategory === 'alcoholic-range' ? 'text-orange-300' : 'text-white/50'
          }`}
          style={{ left: '5px' }}
          onClick={() => handleCategoryClick('alcoholic-range')}
        >
          Alcoholic Range
        </div>
        
        {/* Cocktail Bases */}
        <div
          data-layer="Cocktail Bases"
          className={`CocktailBases absolute top-[23.37px] text-center justify-start text-sm font-medium font-['Poppins'] uppercase leading-5 tracking-wider cursor-pointer hover:text-orange-300 transition-colors ${
            activeCategory === 'cocktail-bases' ? 'text-orange-300' : 'text-white/50'
          }`}
          style={{ left: '215.06px' }}
          onClick={() => handleCategoryClick('cocktail-bases')}
        >
          Cocktail Bases
        </div>
        
        {/* Artisan Mixers */}
        <div
          data-layer="Artisan Mixers"
          className={`ArtisanMixers absolute top-[23.37px] text-center justify-start text-sm font-medium font-['Poppins'] uppercase leading-5 tracking-wider cursor-pointer hover:text-orange-300 transition-colors ${
            activeCategory === 'artisan-mixers' ? 'text-orange-300' : 'text-white/50'
          }`}
          style={{ left: '408.06px' }}
          onClick={() => handleCategoryClick('artisan-mixers')}
        >
          Artisan Mixers
        </div>
        
        {/* eSPRESSO MARTINI BASE */}
        <div
          data-layer="eSPRESSO MARTINI BASE"
          className={`EspressoMartiniBase absolute top-[23.37px] text-center justify-start text-sm font-medium font-['Poppins'] uppercase leading-5 tracking-wider cursor-pointer hover:text-orange-300 transition-colors ${
            activeCategory === 'espresso-martini-base' ? 'text-orange-300' : 'text-white/50'
          }`}
          style={{ left: '604.06px' }}
          onClick={() => handleCategoryClick('espresso-martini-base')}
        >
          eSPRESSO MARTINI BASE
        </div>
        
        {/* Dynamic Orange Line Indicator */}
        <div 
          className="absolute top-[60px] w-24 h-0.5 bg-orange-300 transition-all duration-300 ease-in-out"
          style={{ left: `${getActiveIndicatorPosition()}px` }}
        />
      </div>
    </div>
  );
};

export default Variety;