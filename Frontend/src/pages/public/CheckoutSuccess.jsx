import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import BodyFooter from '../../components/BodyFooter';

const CheckoutSuccess = () => {
  const navigate = useNavigate();
  
  // Generate random order number
  const generateOrderNumber = () => {
    const prefix = 'CRT-';
    const randomNum = Math.floor(Math.random() * 90000000) + 10000000;
    return prefix + randomNum;
  };

  const orderNumber = generateOrderNumber();

  const handleContinueShopping = () => {
    navigate('/shop');
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-orange-300/20">
      <Navbar />
      
      {/* Checkout Success Content */}
      <div className="w-full min-h-[957px] relative bg-orange-300/20 pt-20">
        <div className="w-full max-w-[1076px] mx-auto px-4 sm:px-6 md:px-8 lg:px-0 py-12">
          <div className="flex flex-col justify-start items-start gap-2.5">
            <div className="self-stretch flex flex-col justify-start items-start gap-8">
              <div className="self-stretch flex flex-col justify-start items-start gap-12">
                <div className="self-stretch flex flex-col justify-start items-start gap-8">
                  <div className="self-stretch flex flex-col justify-start items-start gap-2.5">
                    {/* Success Icon and Line */}
                    <div className="self-stretch flex flex-col justify-start items-center gap-5">
                      <div className="self-stretch h-14 px-4 sm:px-8 md:px-16 lg:px-80 flex flex-col justify-start items-center">
                        <div className="relative">
                          <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M45.4191 20.8333C46.3705 25.5027 45.6925 30.3571 43.4979 34.587C41.3034 38.817 37.7251 42.1667 33.3597 44.0777C28.9944 45.9887 24.1058 46.3454 19.5093 45.0882C14.9128 43.8311 10.8861 41.0362 8.1009 37.1696C5.31566 33.303 3.94017 28.5984 4.2038 23.8404C4.46742 19.0823 6.35424 14.5585 9.5496 11.0233C12.745 7.488 17.0557 5.15504 21.763 4.41342C26.4702 3.6718 31.2895 4.56635 35.417 6.94789" stroke="#00C950" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M18.75 22.9167L25 29.1667L45.8333 8.33333" stroke="#00C950" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                      </div>
                      <div className="relative">
                        <svg width="62" height="2" viewBox="0 0 62 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect width="61.6431" height="1.91596" fill="#C9A96E"/>
                        </svg>
                      </div>
                    </div>

                    {/* Order Confirmed Title */}
                    <div className="self-stretch h-9 relative">
                      <div className="w-full flex justify-center">
                        <span className="text-stone-950 text-4xl font-medium font-['Playfair_Display'] leading-[69.37px]">Order </span>
                        <span className="text-orange-300 text-4xl font-medium font-['Playfair_Display'] leading-[69.37px]">Confirmed!</span>
                      </div>
                    </div>

                    {/* Thank You Message */}
                    <div className="self-stretch flex flex-col justify-start items-start gap-2">
                      <div className="self-stretch h-7 relative">
                        <div className="w-full text-center justify-start text-stone-950/40 text-sm font-normal font-['Poppins'] leading-7">
                          Thank you for your order. We're already preparing your premium mixers.
                        </div>
                      </div>
                      <div className="self-stretch h-5 relative">
                        <div className="w-full text-center justify-start text-orange-300 text-sm font-normal font-['Poppins'] leading-5 tracking-wider">
                          Order Number: {orderNumber}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* What's Next and Email Sections */}
                  <div className="self-stretch flex flex-col justify-start items-start gap-12">
                    <div className="self-stretch flex flex-col lg:flex-row justify-start items-center gap-12">
                      {/* What's Next Card */}
                      <div className="w-full lg:w-[516px] p-4 outline outline-[1.25px] outline-offset-[-1.25px] outline-stone-950/10 inline-flex flex-col justify-start items-start gap-2.5">
                        <div className="self-stretch h-32 flex flex-col justify-start items-start gap-2.5">
                          <div className="relative">
                            <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M12.354 24.4103C12.6955 24.6075 13.0829 24.7113 13.4773 24.7113C13.8717 24.7113 14.2591 24.6075 14.6006 24.4103L22.4641 19.9169C22.8053 19.72 23.0887 19.4367 23.2858 19.0956C23.483 18.7545 23.587 18.3675 23.5874 17.9736V8.98679C23.587 8.59281 23.483 8.20586 23.2858 7.86475C23.0887 7.52365 22.8053 7.2404 22.4641 7.04341L14.6006 2.55002C14.2591 2.35283 13.8717 2.24902 13.4773 2.24902C13.0829 2.24902 12.6955 2.35283 12.354 2.55002L4.49053 7.04341C4.14933 7.2404 3.86593 7.52365 3.66876 7.86475C3.47159 8.20586 3.36759 8.59281 3.36719 8.98679V17.9736C3.36759 18.3675 3.47159 18.7545 3.66876 19.0956C3.86593 19.4367 4.14933 19.72 4.49053 19.9169L12.354 24.4103Z" stroke="#C9A96E" strokeWidth="2.24669" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M13.4766 24.7136V13.4801" stroke="#C9A96E" strokeWidth="2.24669" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M3.69531 7.8634L13.4797 13.4801L23.264 7.8634" stroke="#C9A96E" strokeWidth="2.24669" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M8.42188 4.79675L18.532 10.582" stroke="#C9A96E" strokeWidth="2.24669" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                          <div className="self-stretch h-7 relative">
                            <div className="justify-start text-stone-950 text-lg font-medium font-['Playfair_Display'] leading-7">
                              What's Next?
                            </div>
                          </div>
                          <div className="self-stretch h-11 relative">
                            <div className="w-full lg:w-[480px] justify-start text-stone-950/40 text-xs font-normal font-['Poppins'] leading-6">
                              Your order will be packed with care and shipped within 1-2 business days. Standard delivery takes 3-5 business days.
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Check Your Email Card */}
                      <div className="w-full lg:w-[516px] h-40 p-4 outline outline-[1.25px] outline-offset-[-1.25px] outline-stone-950/10 inline-flex flex-col justify-start items-start gap-2.5">
                        <div className="self-stretch flex flex-col justify-start items-start gap-2.5">
                          <div className="relative">
                            <svg width="27" height="27" viewBox="0 0 27 27" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M22.4702 4.49341H4.49669C3.25588 4.49341 2.25 5.49929 2.25 6.7401V20.2203C2.25 21.4611 3.25588 22.4669 4.49669 22.4669H22.4702C23.711 22.4669 24.7169 21.4611 24.7169 20.2203V6.7401C24.7169 5.49929 23.711 4.49341 22.4702 4.49341Z" stroke="#C9A96E" strokeWidth="2.24669" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M24.7169 7.8634L14.6405 14.2665C14.2937 14.4838 13.8927 14.599 13.4835 14.599C13.0742 14.599 12.6732 14.4838 12.3264 14.2665L2.25 7.8634" stroke="#C9A96E" strokeWidth="2.24669" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                          <div className="self-stretch h-7 relative">
                            <div className="justify-start text-stone-950 text-lg font-medium font-['Playfair_Display'] leading-7">
                              Check Your Email
                            </div>
                          </div>
                          <div className="self-stretch h-11 relative">
                            <div className="w-full lg:w-[484px] justify-start text-stone-950/40 text-xs font-normal font-['Poppins'] leading-6">
                              We've sent you a confirmation email with your order details and tracking information once it ships.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Order Summary */}
                    <div className="self-stretch p-5 outline outline-[1.25px] outline-offset-[-1.25px] outline-stone-950/10 flex flex-col justify-start items-start gap-3">
                      <div className="self-stretch h-8 relative">
                        <div className="justify-start text-stone-950 text-xl font-medium font-['Playfair_Display'] leading-8">
                          Order Summary
                        </div>
                      </div>
                      <div className="self-stretch h-24 pb-[1.25px] border-b-[1.25px] border-stone-950/10 flex flex-col justify-start items-start gap-2.5">
                        <div className="self-stretch h-10 inline-flex justify-between items-start">
                          <div className="w-32 h-10 relative">
                            <div className="justify-start text-stone-950/50 text-sm font-normal font-['Poppins'] leading-5">
                              Shipping Address
                            </div>
                          </div>
                          <div className="w-36 h-10 relative">
                            <div className="text-right justify-start text-stone-950 text-sm font-normal font-['Poppins'] leading-5">
                              123 Collins Street
                            </div>
                            <div className="text-right justify-start text-stone-950 text-sm font-normal font-['Poppins'] leading-5">
                              Melbourne VIC 3000
                            </div>
                          </div>
                        </div>
                        <div className="self-stretch h-5 inline-flex justify-between items-start">
                          <div className="w-32 h-5 relative">
                            <div className="justify-start text-stone-950/50 text-sm font-normal font-['Poppins'] leading-5">
                              Payment Method
                            </div>
                          </div>
                          <div className="w-32 h-5 relative">
                            <div className="justify-start text-stone-950 text-sm font-normal font-['Poppins'] leading-5">
                              •••• •••• •••• 4242
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="self-stretch h-4 relative">
                        <div className="w-full text-center justify-start text-stone-950/30 text-xs font-normal font-['Poppins'] leading-4">
                          You'll receive updates via email as your order progresses.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="self-stretch h-12 inline-flex justify-center items-start gap-4">
                  <button 
                    onClick={handleContinueShopping}
                    className="w-60 h-12 relative bg-orange-300 hover:bg-orange-400 transition-colors"
                  >
                    <div className="text-center justify-start text-stone-950 text-xs font-medium font-['Poppins'] uppercase leading-4 tracking-widest">
                      Continue Shopping
                    </div>
                  </button>
                  <button 
                    onClick={handleBackToHome}
                    className="w-52 h-12 relative outline outline-[1.25px] outline-offset-[-1.25px] outline-orange-300 hover:bg-orange-300/10 transition-colors"
                  >
                    <div className="text-center justify-start text-orange-300 text-xs font-medium font-['Poppins'] uppercase leading-4 tracking-widest">
                      Back to Home
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <BodyFooter />
    </div>
  );
};

export default CheckoutSuccess;
