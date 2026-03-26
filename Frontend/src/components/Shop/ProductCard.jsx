import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/cartSlice';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleProductClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart(product));
  };

  return (
    <div 
      className="w-full max-w-sm mx-auto lg:mx-0 outline outline-1 outline-neutral-950/10 overflow-hidden bg-white cursor-pointer group"
      onClick={handleProductClick}
    >
      <div className="relative w-full h-64 bg-stone-950 overflow-hidden">
        <img 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          src={product.image}
          alt={product.name}
        />
        <div className="absolute inset-0 opacity-40 bg-gradient-to-b from-neutral-900 to-black/0" />
      </div>
      <div className="p-4 sm:p-5">
        <h3 className="text-lg sm:text-xl text-stone-950 font-medium font-['Playfair_Display'] leading-6 mb-2">
          {product.name}
        </h3>
        <p className="text-xs sm:text-sm text-neutral-950/40 font-normal font-['Poppins'] leading-5 mb-4">
          {product.description}
        </p>
        <div className="flex items-center justify-between mb-6">
          <span className="text-2xl font-normal font-['Playfair_Display'] leading-8 text-orange-300">
            {product.price}
          </span>
          <span className="text-xs font-normal font-['Poppins'] leading-4 text-neutral-950/30">
            {product.volume}
          </span>
        </div>
        <button 
          className="w-full outline outline-[0.44px] outline-orange-300 py-2 flex items-center justify-center gap-2 group hover:bg-orange-300/5 transition-colors"
          onClick={handleAddToCart}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_239_1899)">
              <path d="M3.99206 10.9784C4.26766 10.9784 4.49108 10.755 4.49108 10.4794C4.49108 10.2038 4.26766 9.98035 3.99206 9.98035C3.71646 9.98035 3.49304 10.2038 3.49304 10.4794C3.49304 10.755 3.71646 10.9784 3.99206 10.9784Z" stroke="#C9A96E" strokeWidth="0.998035" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9.48107 10.9784C9.75667 10.9784 9.98009 10.755 9.98009 10.4794C9.98009 10.2038 9.75667 9.98035 9.48107 9.98035C9.20547 9.98035 8.98206 10.2038 8.98206 10.4794C8.98206 10.755 9.20547 10.9784 9.48107 10.9784Z" stroke="#C9A96E" strokeWidth="0.998035" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M1.02283 1.02301H2.02086L3.34825 7.22081C3.39694 7.44779 3.52324 7.6507 3.7054 7.79461C3.88756 7.93852 4.11419 8.01442 4.34628 8.00926H9.22668C9.45382 8.00889 9.67404 7.93106 9.85096 7.78861C10.0279 7.64616 10.1509 7.44763 10.1998 7.2258L11.0231 3.5181H2.55481" stroke="#C9A96E" strokeWidth="0.998035" strokeLinecap="round" strokeLinejoin="round"/>
            </g>
            <defs>
              <clipPath id="clip0_239_1899">
                <rect width="11.9764" height="11.9764" fill="white"/>
              </clipPath>
            </defs>
          </svg>
          <span className="text-xs font-medium font-['Poppins'] uppercase leading-3 tracking-widest text-orange-300">
            Add to Cart
          </span>
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
