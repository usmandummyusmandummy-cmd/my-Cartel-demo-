import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', formData);
    // login(formData.email, formData.password);
    // navigate('/');
  };

  return (
    <div data-layer="Login" className="Login w-full min-h-screen py-10 bg-neutral-900 flex justify-center items-center overflow-hidden">
      <div data-layer="motion.div" className="MotionDiv w-96 inline-flex flex-col justify-start items-start gap-8 mt-10">
        <div data-layer="div" className="Div self-stretch h-52 relative">
          <img data-layer="img" className="Img w-36 h-16 left-[149.94px] top-0 absolute" src="/logo.png.png" />
          <div data-svg-wrapper data-layer="Container" className="Container left-[192px] top-[95.96px] absolute">
            <svg width="64" height="2" viewBox="0 0 64 2" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="63.9813" height="1.98864" fill="#C9A96E"/>
            </svg>
          </div>
          <div data-layer="h1" className="H1 w-96 h-14 left-0 top-[121.94px] absolute">
            <div data-layer="Welcome Back" className="WelcomeBack left-[94.30px] top-[-1.40px] absolute text-center justify-start"><span className="text-white text-4xl font-medium font-['Playfair_Display'] leading-[60px]">Welcome </span><span className="text-orange-300 text-4xl font-medium font-['Playfair_Display'] leading-[60px]">Back</span></div>
          </div>
          <div data-layer="p" className="P w-96 h-5 left-0 top-[189.91px] absolute">
            <div data-layer="Sign in to your account" className="SignInToYourAccount left-[140.83px] top-[-0.70px] absolute text-center justify-start text-white/50 text-sm font-normal font-['Poppins'] leading-5">Sign in to your account</div>
          </div>
        </div>
        <form onSubmit={handleSubmit} data-layer="form" className="Form self-stretch h-80 flex flex-col justify-start items-start gap-6 relative z-10">
          <div data-layer="div" className="Div self-stretch h-20 flex flex-col justify-start items-start gap-2">
            <div data-layer="label" className="Label self-stretch h-5 relative">
              <div data-layer="Email Address" className="EmailAddress left-0 top-[-0.70px] absolute justify-start text-white/70 text-sm font-medium font-['Poppins'] leading-5">Email Address</div>
            </div>
            <div data-layer="Container" className="Container self-stretch h-14 relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="Input w-96 h-14 pl-12 pr-4 py-3.5 left-0 top-0 absolute bg-zinc-900 outline outline-[1.30px] outline-offset-[-1.30px] outline-white/10 inline-flex justify-start items-center overflow-hidden text-white/50 text-sm font-normal font-['Poppins']"
                required
              />
              <div data-svg-wrapper data-layer="Mail" className="Mail left-[15.99px] top-[17.06px] absolute pointer-events-none">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_145_5595)">
                <path d="M14.9994 2.99986H2.99993C2.17154 2.99986 1.5 3.67141 1.5 4.49979V13.4994C1.5 14.3278 2.17154 14.9993 2.99993 14.9993H14.9994C15.8278 14.9993 16.4993 14.3278 16.4993 13.4994V4.49979C16.4993 3.67141 15.8278 2.99986 14.9994 2.99986Z" stroke="#C9A96E" strokeWidth="1.49993" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16.4993 5.24976L9.77213 9.52457C9.54059 9.66963 9.27289 9.74657 8.99966 9.74657C8.72644 9.74657 8.45873 9.66963 8.2272 9.52457L1.5 5.24976" stroke="#C9A96E" strokeWidth="1.49993" strokeLinecap="round" strokeLinejoin="round"/>
                </g>
                <defs>
                <clipPath id="clip0_145_5595">
                <rect width="17.9992" height="17.9992" fill="white"/>
                </clipPath>
                </defs>
                </svg>
              </div>
            </div>
          </div>
          <div data-layer="div" className="Div self-stretch h-20 flex flex-col justify-start items-start gap-2">
            <div data-layer="label" className="Label self-stretch h-5 relative">
              <div data-layer="Password" className="Password left-0 top-[-0.70px] absolute justify-start text-white/70 text-sm font-medium font-['Poppins'] leading-5">Password</div>
            </div>
            <div data-layer="Container" className="Container self-stretch h-14 relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="Input w-96 h-14 px-12 py-3.5 left-0 top-0 absolute bg-zinc-900 outline outline-[1.30px] outline-offset-[-1.30px] outline-white/10 inline-flex justify-start items-center overflow-hidden text-white/50 text-sm font-normal font-['Poppins']"
                required
              />
              <div data-svg-wrapper data-layer="Lock" className="Lock left-[15.99px] top-[17.06px] absolute pointer-events-none">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14.2495 8.24963H3.74993C2.92154 8.24963 2.25 8.92118 2.25 9.74957V14.9993C2.25 15.8277 2.92154 16.4993 3.74993 16.4993H14.2495C15.0778 16.4993 15.7494 15.8277 15.7494 14.9993V9.74957C15.7494 8.92118 15.0778 8.24963 14.2495 8.24963Z" stroke="#C9A96E" strokeWidth="1.49993" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M5.25 8.24963V5.24977C5.25 4.25525 5.64507 3.30147 6.3483 2.59824C7.05153 1.89501 8.00531 1.49994 8.99983 1.49994C9.99435 1.49994 10.9481 1.89501 11.6514 2.59824C12.3546 3.30147 12.7497 4.25525 12.7497 5.24977V8.24963" stroke="#C9A96E" strokeWidth="1.49993" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <button type="button" onClick={() => setShowPassword(!showPassword)} data-layer="button" className="Button size-4 left-[414px] top-[17.06px] absolute inline-flex flex-col justify-start items-start cursor-pointer hover:opacity-80 transition-opacity">
                <div data-svg-wrapper data-layer="Eye" className="Eye relative">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clipPath="url(#clip0_145_5608)">
                  <path d="M1.54688 9.26058C1.48437 9.0922 1.48437 8.90698 1.54688 8.7386C2.15562 7.26256 3.18894 6.00051 4.51582 5.11244C5.8427 4.22437 7.4034 3.75029 9.00004 3.75029C10.5967 3.75029 12.1574 4.22437 13.4843 5.11244C14.8111 6.00051 15.8445 7.26256 16.4532 8.7386C16.5157 8.90698 16.5157 9.0922 16.4532 9.26058C15.8445 10.7366 14.8111 11.9987 13.4843 12.8867C12.1574 13.7748 10.5967 14.2489 9.00004 14.2489C7.4034 14.2489 5.8427 13.7748 4.51582 12.8867C3.18894 11.9987 2.15562 10.7366 1.54688 9.26058Z" stroke="white" strokeOpacity="0.4" strokeWidth="1.49993" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8.9999 11.2495C10.2425 11.2495 11.2498 10.2422 11.2498 8.99959C11.2498 7.75701 10.2425 6.74969 8.9999 6.74969C7.75731 6.74969 6.75 7.75701 6.75 8.99959C6.75 10.2422 7.75731 11.2495 8.9999 11.2495Z" stroke="white" strokeOpacity="0.4" strokeWidth="1.49993" strokeLinecap="round" strokeLinejoin="round"/>
                  </g>
                  <defs>
                  <clipPath id="clip0_145_5608">
                  <rect width="17.9992" height="17.9992" fill="white"/>
                  </clipPath>
                  </defs>
                  </svg>
                </div>
              </button>
            </div>
          </div>
          <div data-layer="div" className="Div self-stretch h-5 inline-flex justify-between items-center">
  <div data-layer="label" className="Label w-32 h-5 flex justify-start items-center gap-2">
    <div data-svg-wrapper data-layer="input" className="Input relative">
      <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.5" y="0.5" width="15.8628" height="15.9878" fill="#1A1A1A"/>
        <rect x="0.5" y="0.5" width="15.8628" height="15.9878" stroke="#C9A96E"/>
      </svg>
    </div>
    <div data-layer="span" className="Span w-28 h-5 relative">
      <div data-layer="Remember me" className="RememberMe left-0 top-[-0.70px] absolute justify-start text-white/60 text-sm font-medium font-['Poppins'] leading-5">Remember me</div>
    </div>
  </div>
  <div data-layer="button" className="Button w-32 h-5 relative">
    <Link to="/forgot-password" className="block cursor-pointer hover:opacity-80 transition-opacity">
      <div data-layer="Forgot password?" className="ForgotPassword left-[1px] top-[-0.70px] absolute text-center justify-start text-orange-300 text-sm font-medium font-['Poppins'] leading-5">Forgot password?</div>
    </Link>
  </div>
          </div>
          <button type="submit" data-layer="button" className="Button self-stretch h-12 relative bg-orange-300 cursor-pointer z-10 hover:bg-orange-400 transition-colors">
            <div data-layer="Sign In" className="SignIn left-[193.04px] top-[16.29px] absolute text-center justify-start text-neutral-900 text-xs font-medium font-['Poppins'] uppercase leading-5 tracking-[2.56px]">Sign In</div>
          </button>
        </form>
        <div data-layer="p" className="P self-stretch h-6 relative z-10">
          <div data-layer="Don't have an account?" className="DonTHaveAnAccount left-[107.05px] top-[0.60px] absolute text-center justify-start text-white/50 text-sm font-normal font-['Poppins'] leading-5">Don&apos;t have an account? </div>
          <Link to="/signup" data-layer="button" className="Button w-16 h-6 left-[278.69px] top-0 absolute cursor-pointer">
            <div data-layer="Sign Up" className="SignUp left-[-40px] top-[-0.70px] absolute text-center justify-start text-orange-300 text-base font-medium font-['Poppins'] leading-6 hover:underline">Sign Up</div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
