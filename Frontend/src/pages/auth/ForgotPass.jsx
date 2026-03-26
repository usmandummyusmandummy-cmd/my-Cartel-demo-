import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const ForgotPass = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { forgotPassword } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    console.log('Forgot password attempt:', email);
    // forgotPassword(email);
    // navigate('/login');
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div data-layer="Forgot Password" className="ForgotPassword w-full h-screen bg-neutral-900 flex justify-center items-center overflow-hidden">
      <div data-layer="motion.div" className="MotionDiv w-96 inline-flex flex-col justify-start items-start gap-8 mt-10">
        <div data-layer="div" className="Div self-stretch h-52 relative">
          <img data-layer="img" className="Img w-36 h-16 left-[149.94px] top-0 absolute" src="/logo.png.png" />
          <div data-svg-wrapper data-layer="Container" className="Container left-[192px] top-[95.96px] absolute">
            <svg width="64" height="2" viewBox="0 0 64 2" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="63.9813" height="1.98864" fill="#C9A96E"/>
            </svg>
          </div>
          <div data-layer="h1" className="H1 w-96 h-14 left-0 top-[121.94px] absolute">
            <div data-layer="Forgot Password?" className="ForgotPassword left-[68.97px] top-[-1.40px] absolute text-center justify-start"><span className="text-white text-4xl font-medium font-['Playfair_Display'] leading-[60px]">Forgot </span><span className="text-orange-300 text-4xl font-medium font-['Playfair_Display'] leading-[60px]">Password?</span></div>
          </div>
          <div data-layer="p" className="P w-96 h-5 left-0 top-[189.91px] absolute">
            <div data-layer="Enter your email and we'll send you reset instruct" className="EnterYourEmailAndWeLlSendYouResetInstruct left-[33.96px] top-[-0.70px] absolute text-center justify-start text-white/50 text-sm font-normal font-['Poppins'] leading-5">Enter your email and we&apos;ll send you reset instructions</div>
          </div>
        </div>
        <form onSubmit={handleSubmit} data-layer="form" className="Form self-stretch h-40 flex flex-col justify-start items-start gap-6">
          <div data-layer="div" className="Div self-stretch h-20 flex flex-col justify-start items-start gap-2">
            <div data-layer="label" className="Label self-stretch h-5 relative">
              <div data-layer="Email Address" className="EmailAddress left-0 top-[-0.70px] absolute justify-start text-white/70 text-sm font-medium font-['Poppins'] leading-5">Email Address</div>
            </div>
            <div data-layer="Container" className="Container self-stretch h-14 relative">
              <div data-layer="input" className="Input w-96 h-14 pl-12 pr-4 py-3.5 left-0 top-0 absolute bg-zinc-900 outline outline-[1.30px] outline-offset-[-1.30px] outline-white/10 inline-flex justify-start items-center overflow-hidden">
                <div data-layer="your@email.com" className="YourEmailCom justify-start text-white/50 text-sm font-normal font-['Poppins']">your@email.com</div>
              </div>
              <div data-svg-wrapper data-layer="Mail" className="Mail left-[15.99px] top-[17.06px] absolute">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clip-path="url(#clip0_148_6665)">
                    <path d="M14.9994 2.99986H2.99993C2.17154 2.99986 1.5 3.67141 1.5 4.49979V13.4994C1.5 14.3278 2.17154 14.9993 2.99993 14.9993H14.9994C15.8278 14.9993 16.4993 14.3278 16.4993 13.4994V4.49979C16.4993 3.67141 15.8278 2.99986 14.9994 2.99986Z" stroke="#C9A96E" stroke-width="1.49993" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M16.4993 5.24976L9.77213 9.52456C9.54059 9.66963 9.27289 9.74656 8.99966 9.74656C8.72644 9.74656 8.45873 9.66963 8.2272 9.52456L1.5 5.24976" stroke="#C9A96E" stroke-width="1.49993" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_148_6665">
                      <rect width="17.9992" height="17.9992" fill="white"/>
                    </clipPath>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
          <button type="submit" data-layer="button" className="Button self-stretch h-12 relative bg-orange-300" disabled={isLoading}>
            <div data-svg-wrapper data-layer="Send" className="Send left-[133.10px] top-[16.58px] absolute">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_148_6669)">
                  <path d="M10.9014 16.2638C10.9299 16.3348 10.9795 16.3954 11.0434 16.4374C11.1073 16.4795 11.1826 16.5009 11.259 16.499C11.3355 16.497 11.4096 16.4717 11.4713 16.4265C11.533 16.3812 11.5793 16.3181 11.6041 16.2458L16.4789 1.99641C16.5029 1.92996 16.5075 1.85805 16.4921 1.78909C16.4768 1.72013 16.4421 1.65697 16.3921 1.60701C16.3421 1.55705 16.279 1.52236 16.21 1.50698C16.1411 1.4916 16.0692 1.49618 16.0027 1.52018L1.75334 6.39496C1.68097 6.41978 1.61792 6.46615 1.57265 6.52784C1.52739 6.58952 1.50208 6.66358 1.50012 6.74007C1.49816 6.81655 1.51965 6.89181 1.56169 6.95573C1.60374 7.01966 1.66433 7.06919 1.73534 7.09768L7.68258 9.48257C7.87058 9.55785 8.0414 9.67041 8.18473 9.81348C8.32806 9.95655 8.44093 10.1272 8.51654 10.315L10.9014 16.2638Z" stroke="#121212" stroke-width="1.49993" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M16.3902 1.61018L8.18555 9.81406" stroke="#121212" stroke-width="1.49993" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
                <defs>
                  <clipPath id="clip0_148_6669">
                    <rect width="17.9992" height="17.9992" fill="white"/>
                  </clipPath>
                </defs>
              </svg>
            </div>
            <div data-layer="Send Reset Link" className="SendResetLink left-[168.09px] top-[16.29px] absolute text-center justify-start text-neutral-900 text-xs font-medium font-['Poppins'] uppercase leading-5 tracking-[2.56px]">{isLoading ? 'Sending...' : 'Send Reset Link'}</div>
          </button>
        </form>
        <div data-layer="p" className="P self-stretch h-6 relative z-10">
          <div data-layer="Remember your password?" className="RememberYourPassword left-[96.26px] top-[0.60px] absolute text-center justify-start text-white/50 text-sm font-normal font-['Poppins'] leading-5 pointer-events-none">Remember your password? </div>
          <div data-layer="button" onClick={() => navigate('/login')} className="Button w-14 h-6 left-[297.22px] top-0 absolute cursor-pointer hover:opacity-80 transition-opacity">
            <div data-layer="Sign In" className="SignIn left-[-40px] top-[-0.70px] absolute text-center justify-start text-orange-300 text-base font-medium font-['Poppins'] leading-6 pointer-events-none">Sign In</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPass;