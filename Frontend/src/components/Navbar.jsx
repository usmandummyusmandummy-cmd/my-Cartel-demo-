import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAuth } from '../hooks/useAuth';
import { FaUser } from "react-icons/fa";
import BarCartelLogo from "../assets/images/BarCartel.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav data-layer="nav" className="Nav w-[1440.26px] h-20 pl-44 pr-36 pb-[1.30px] bg-neutral-900 inline-flex flex-col justify-start items-start fixed top-0 left-0 z-50">
      <div data-layer="div" className="Div w-[1076px] h-20 inline-flex justify-between items-center">
        <Link to="/" data-layer="img" className="Img w-28 h-12 relative">
          <img
            src="/logo.png.png"
            alt="Logo"
            className="w-full h-full object-contain"
          />
        </Link>
        
        <div data-layer="ul" className="Ul w-[628.06px] h-9 flex justify-start items-center gap-8">
          <div data-layer="li" className="Li w-28 h-6 relative">
            <Link to="/BarCartel" data-layer="button" className="Button w-28 h-5 left-0 top-[2.60px] absolute">
              <div data-layer="Bar Cartel's" className="BarCartelS left-[5px] top-[0.30px] absolute text-center justify-start text-white/70 text-xs font-medium font-['Poppins'] uppercase leading-5 tracking-widest">Bar Cartel&apos;s</div>
            </Link>
          </div>
          
          <div data-layer="li" className="Li w-11 h-6 relative">
            <Link to="/shop" data-layer="button" className="Button w-11 h-5 left-0 top-[2.60px] absolute">
              <div data-layer="Shop" className="Shop left-[3px] top-[0.30px] absolute text-center justify-start text-white/70 text-xs font-medium font-['Poppins'] uppercase leading-5 tracking-widest">Shop</div>
            </Link>
          </div>
          
          <div data-layer="li" className="Li w-24 h-6 relative">
            <Link to="/our-story" data-layer="button" className="Button w-24 h-5 left-0 top-[2.60px] absolute">
              <div data-layer="Our Story" className="OurStory left-[4px] top-[0.30px] absolute text-center justify-start text-white/70 text-xs font-medium font-['Poppins'] uppercase leading-5 tracking-widest">Our Story</div>
            </Link>
          </div>
          
          <div data-layer="li" className="Li w-20 h-6 relative">
            <Link to="/contact" data-layer="button" className="Button w-20 h-5 left-0 top-[2.60px] absolute">
              <div data-layer="Contact" className="Contact left-[1px] top-[0.30px] absolute text-center justify-start text-white/70 text-xs font-medium font-['Poppins'] uppercase leading-5 tracking-widest">Contact</div>
            </Link>
          </div>
          
          <div data-layer="li" className="Li w-5 h-7 relative">
            <Link to="/cart" data-layer="button" className="Button size-5 left-0 top-0 absolute relative">
              <div data-svg-wrapper data-layer="ShoppingCart" className="Shoppingcart left-0 top-0 absolute">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.66266 18.3222C7.12262 18.3222 7.49549 17.9493 7.49549 17.4893C7.49549 17.0294 7.12262 16.6565 6.66266 16.6565C6.2027 16.6565 5.82983 17.0294 5.82983 17.4893C5.82983 17.9493 6.2027 18.3222 6.66266 18.3222Z" stroke="white" stroke-opacity="0.7" stroke-width="1.66565" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M15.8238 18.3222C16.2838 18.3222 16.6566 17.9493 16.6566 17.4893C16.6566 17.0294 16.2838 16.6565 15.8238 16.6565C15.3638 16.6565 14.991 17.0294 14.991 17.4893C14.991 17.9493 15.3638 18.3222 15.8238 18.3222Z" stroke="white" stroke-opacity="0.7" stroke-width="1.66565" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M1.70728 1.70729H3.37293L5.58824 12.051C5.66951 12.4298 5.88029 12.7685 6.18431 13.0086C6.48832 13.2488 6.86655 13.3755 7.2539 13.3669H15.3989C15.778 13.3662 16.1455 13.2363 16.4408 12.9986C16.7361 12.7609 16.9414 12.4295 17.0229 12.0593L18.3971 5.87142H4.26405" stroke="white" stroke-opacity="0.7" stroke-width="1.66565" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              {cart.totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-orange-300 text-stone-950 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cart.totalItems}
                </span>
              )}
            </Link>
          </div>
          
          <div data-layer="li" className="Li w-28 h-9 relative">
            {user ? (
              <div className="flex items-center gap-4">
                <Link to={user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard'} className="text-orange-300 text-xs font-medium font-['Poppins'] uppercase leading-4 tracking-widest">
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-orange-300 text-xs font-medium font-['Poppins'] uppercase leading-4 tracking-widest"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" data-layer="button" className="Button w-28 h-9 left-0 top-0 absolute outline outline-[1.30px] outline-offset-[-1.30px] outline-orange-300 flex items-center justify-center">
                <div data-svg-wrapper data-layer="User" className="User left-[21.29px] top-[10.29px] absolute">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.6589 13.9915V12.659C12.6589 11.9521 12.3782 11.2743 11.8784 10.7745C11.3786 10.2747 10.7007 9.99391 9.99391 9.99391H5.99634C5.28953 9.99391 4.61166 10.2747 4.11187 10.7745C3.61208 11.2743 3.3313 11.9521 3.3313 12.659V13.9915" stroke="#C9A96E" stroke-width="1.33252" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M7.99512 7.32887C9.46698 7.32887 10.6602 6.13569 10.6602 4.66383C10.6602 3.19196 9.46698 1.99878 7.99512 1.99878C6.52326 1.99878 5.33008 3.19196 5.33008 4.66383C5.33008 6.13569 6.52326 7.32887 7.99512 7.32887Z" stroke="#C9A96E" stroke-width="1.33252" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
                <div data-layer="Login" className="Login left-[47.27px] top-[9.59px] absolute text-center justify-start text-orange-300 text-xs font-medium font-['Poppins'] uppercase leading-4 tracking-widest">Login</div>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;