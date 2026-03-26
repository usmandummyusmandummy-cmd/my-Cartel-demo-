import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { signup } = useAuth();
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
    console.log('Signup attempt:', formData);
    // signup(formData);
    // navigate('/');
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-start bg-neutral-900 px-4 pt-10">
      <div data-layer="motion.div" className="MotionDiv w-[575.99px] h-[886.76px] relative">
        <Link to="/" data-layer="button" className="Button w-32 h-5 left-0 top-0 absolute">
          <div data-svg-wrapper data-layer="ArrowLeft" className="Arrowleft left-0 top-[1.78px] absolute">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.9992 14.2478L3.75 8.99862L8.9992 3.74942" stroke="white" stroke-opacity="0.6" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M14.2484 8.99863H3.75" stroke="white" stroke-opacity="0.6" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div data-layer="Back to Home" className="BackToHome left-[27.99px] top-[-0.70px] absolute text-center justify-start text-white/60 text-sm font-medium font-['Poppins'] leading-5">Back to Home</div>
        </Link>
        
        <div data-layer="div" className="Div w-[575.99px] h-52 left-0 top-[53.57px] absolute">
          <img data-layer="img" className="Img w-36 h-16 left-[213.94px] top-0 absolute" src="/logo.png.png" />
          <div data-svg-wrapper data-layer="Container" className="Container left-[255.99px] top-[95.98px] absolute">
            <svg width="64" height="2" viewBox="0 0 64 2" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="63.9925" height="1.98395" fill="#C9A96E"/>
            </svg>
          </div>
          <div data-layer="h1" className="H1 w-[575.99px] h-14 left-0 top-[121.95px] absolute">
            <div data-layer="Join Cartel's" className="JoinCartelS left-[181.23px] top-[-1.41px] absolute text-center justify-start">
              <span className="text-white text-4xl font-medium font-['Playfair_Display'] leading-[60px]">Join </span>
              <span className="text-orange-300 text-4xl font-medium font-['Playfair_Display'] leading-[60px]">Cartel&apos;s</span>
            </div>
          </div>
          <div data-layer="p" className="P w-[575.99px] h-5 left-0 top-[189.95px] absolute">
            <div data-layer="Create your account and start shopping" className="CreateYourAccountAndStartShopping left-[142.83px] top-[-0.70px] absolute text-center justify-start text-white/50 text-sm font-normal font-['Poppins'] leading-5">Create your account and start shopping</div>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} data-layer="form" className="Form w-[575.99px] h-[517.69px] left-0 top-[313.10px] absolute inline-flex flex-col justify-start items-start gap-6">
          <div data-layer="div" className="Div self-stretch h-20 relative">
            <div data-layer="Container" className="Container w-72 h-20 left-0 top-0 absolute inline-flex flex-col justify-start items-start gap-2">
              <div data-layer="label" className="Label self-stretch h-5 relative">
                <div data-layer="Full Name" className="FullName left-0 top-[-0.70px] absolute justify-start text-white/70 text-sm font-medium font-['Poppins'] leading-5">Full Name</div>
              </div>
              <div data-layer="Container" className="Container self-stretch h-14 relative">
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="Input w-72 h-14 pl-12 pr-4 py-3.5 left-0 top-0 absolute bg-zinc-900 outline outline-[1.30px] outline-offset-[-1.30px] outline-white/10 inline-flex justify-start items-center overflow-hidden text-white/50 text-sm font-normal font-['Poppins'] focus:outline-orange-300 transition-colors"
                  required
                />
                <div data-svg-wrapper data-layer="User" className="User left-[15.99px] top-[17.08px] absolute pointer-events-none">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.2484 15.7476V14.2478C14.2484 13.4523 13.9324 12.6893 13.3698 12.1268C12.8073 11.5643 12.0444 11.2483 11.2489 11.2483H6.74954C5.95401 11.2483 5.19107 11.5643 4.62855 12.1268C4.06602 12.6893 3.75 13.4523 3.75 14.2478V15.7476" stroke="#C9A96E" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M8.99954 8.24873C10.6561 8.24873 11.9991 6.90579 11.9991 5.24919C11.9991 3.59259 10.6561 2.24965 8.99954 2.24965C7.34294 2.24965 6 3.59259 6 5.24919C6 6.90579 7.34294 8.24873 8.99954 8.24873Z" stroke="#C9A96E" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>
            <div data-layer="Container" className="Container w-72 h-20 left-[295.99px] top-0 absolute inline-flex flex-col justify-start items-start gap-2">
              <div data-layer="label" className="Label self-stretch h-5 relative">
                <div data-layer="Email Address" className="EmailAddress left-0 top-[-0.70px] absolute justify-start text-white/70 text-sm font-medium font-['Poppins'] leading-5">Email Address</div>
              </div>
              <div data-layer="Container" className="Container self-stretch h-14 relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="noah.white@gmail.com"
                  className="Input w-72 h-14 pl-12 pr-4 py-3.5 left-0 top-0 absolute bg-zinc-900 outline outline-[1.30px] outline-offset-[-1.30px] outline-white/10 inline-flex justify-start items-center overflow-hidden text-white/50 text-sm font-normal font-['Poppins'] focus:outline-orange-300 transition-colors"
                  required
                />
                <div data-svg-wrapper data-layer="Mail" className="Mail left-[15.99px] top-[17.08px] absolute pointer-events-none">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_247_3341)">
                      <path d="M14.9979 2.99954H2.99977C2.17147 2.99954 1.5 3.67101 1.5 4.49931V13.4979C1.5 14.3262 2.17147 14.9977 2.99977 14.9977H14.9979C15.8262 14.9977 16.4977 14.3262 16.4977 13.4979V4.49931C16.4977 3.67101 15.8262 2.99954 14.9979 2.99954Z" stroke="#C9A96E" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M16.4977 5.24919L9.77123 9.52354C9.53972 9.66858 9.27205 9.74551 8.99885 9.74551C8.72566 9.74551 8.45798 9.66858 8.22647 9.52354L1.5 5.24919" stroke="#C9A96E" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_247_3341">
                        <rect width="17.9972" height="17.9972" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          <div data-layer="div" className="Div self-stretch h-20 flex flex-col justify-start items-start gap-2">
            <div data-layer="label" className="Label self-stretch h-5 relative">
              <div data-layer="Phone (optional)" className="PhoneOptional left-0 top-[-0.70px] absolute justify-start text-white/70 text-sm font-medium font-['Poppins'] leading-5">Phone (optional)</div>
            </div>
            <div data-layer="Container" className="Container self-stretch h-14 relative">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(611) 359-9156"
                className="Input w-[575.99px] h-14 pl-12 pr-4 py-3.5 left-0 top-0 absolute bg-zinc-900 outline outline-[1.30px] outline-offset-[-1.30px] outline-white/10 inline-flex justify-start items-center overflow-hidden text-white/50 text-sm font-normal font-['Poppins'] focus:outline-orange-300 transition-colors"
              />
              <div data-svg-wrapper data-layer="Phone" className="Phone left-[15.99px] top-[17.08px] absolute pointer-events-none">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clip-path="url(#clip0_247_3350)">
                    <path d="M16.4978 12.6881V14.9377C16.4986 15.1466 16.4559 15.3533 16.3722 15.5446C16.2885 15.736 16.1658 15.9078 16.0119 16.0489C15.858 16.1901 15.6763 16.2976 15.4785 16.3645C15.2807 16.4314 15.071 16.4563 14.863 16.4375C12.5555 16.1868 10.339 15.3982 8.39153 14.1353C6.57968 12.984 5.04354 11.4479 3.89222 9.63602C2.6249 7.67973 1.83622 5.45241 1.59007 3.13452C1.57133 2.92715 1.59598 2.71815 1.66244 2.52083C1.72889 2.32351 1.83571 2.14219 1.97609 1.98841C2.11646 1.83463 2.28732 1.71177 2.47778 1.62764C2.66824 1.54351 2.87413 1.49996 3.08234 1.49977H5.332C5.69592 1.49619 6.04873 1.62506 6.32467 1.86236C6.6006 2.09967 6.78083 2.42921 6.83177 2.78957C6.92672 3.50951 7.10281 4.2164 7.35669 4.89675C7.45758 5.16515 7.47942 5.45685 7.41961 5.73728C7.3598 6.01771 7.22086 6.27512 7.01924 6.47901L6.06689 7.43136C7.13439 9.30873 8.68883 10.8632 10.5662 11.9307L11.5186 10.9783C11.7224 10.7767 11.9798 10.6378 12.2603 10.5779C12.5407 10.5181 12.8324 10.54 13.1008 10.6409C13.7812 10.8947 14.488 11.0708 15.208 11.1658C15.5723 11.2172 15.9049 11.4007 16.1427 11.6813C16.3806 11.962 16.5069 12.3203 16.4978 12.6881Z" stroke="#C9A96E" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_247_3350">
                      <rect width="17.9972" height="17.9972" fill="white"/>
                    </clipPath>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
          
          <div data-layer="div" className="Div self-stretch h-20 flex flex-col justify-start items-start gap-2">
            <div data-layer="label" className="Label self-stretch h-5 relative">
              <div data-layer="Address (optional)" className="AddressOptional left-0 top-[-0.70px] absolute justify-start text-white/70 text-sm font-medium font-['Poppins'] leading-5">Address (optional)</div>
            </div>
            <div data-layer="Container" className="Container self-stretch h-14 relative">
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="456 Washington Blvd, San Francisco, OR 94101"
                className="Input w-[575.99px] h-14 pl-12 pr-4 py-3.5 left-0 top-0 absolute bg-zinc-900 outline outline-[1.30px] outline-offset-[-1.30px] outline-white/10 inline-flex justify-start items-center overflow-hidden text-white/50 text-sm font-normal font-['Poppins'] focus:outline-orange-300 transition-colors"
              />
              <div data-svg-wrapper data-layer="MapPin" className="Mappin left-[15.99px] top-[17.08px] absolute pointer-events-none">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.9982 7.49884C14.9982 11.243 10.8445 15.1424 9.44976 16.3467C9.31983 16.4444 9.16166 16.4973 8.99908 16.4973C8.83651 16.4973 8.67834 16.4444 8.5484 16.3467C7.15361 15.1424 3 11.243 3 7.49884C3 5.90778 3.63204 4.38189 4.75709 3.25685C5.88214 2.1318 7.40803 1.49976 8.99908 1.49976C10.5901 1.49976 12.1562 2.1318 13.2411 3.25685C14.3661 4.38189 14.9982 5.90778 14.9982 7.49884Z" stroke="#C9A96E" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M8.9977 9.74852C10.2402 9.74852 11.2474 8.74131 11.2474 7.49886C11.2474 6.25617 10.2402 5.24921 8.9977 5.24921C7.75525 5.24921 6.74805 6.25617 6.74805 7.49886C6.74805 8.74131 7.75525 9.74852 8.9977 9.74852Z" stroke="#C9A96E" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div data-layer="div" className="Div self-stretch h-20 relative">
            <div data-layer="Container" className="Container w-72 h-20 left-0 top-0 absolute inline-flex flex-col justify-start items-start gap-2">
              <div data-layer="label" className="Label self-stretch h-5 relative">
                <div data-layer="Password" className="Password left-0 top-[-0.70px] absolute justify-start text-white/70 text-sm font-medium font-['Poppins'] leading-5">Password</div>
              </div>
              <div data-layer="Container" className="Container self-stretch h-14 relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Min. 8 characters"
                  className="Input w-72 h-14 px-12 py-3.5 left-0 top-0 absolute bg-zinc-900 outline outline-[1.30px] outline-offset-[-1.30px] outline-white/10 inline-flex justify-start items-center overflow-hidden text-white/50 text-sm font-normal font-['Poppins'] focus:outline-orange-300 transition-colors"
                  required
                />
                <div data-svg-wrapper data-layer="Lock" className="Lock left-[15.99px] top-[17.08px] absolute pointer-events-none">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_247_3368)">
                      <path d="M14.2482 8.24875H3.74977C2.92147 8.24875 2.25 8.92022 2.25 9.74852V14.9977C2.25 15.826 2.92147 16.4975 3.74977 16.4975H14.2482C15.0765 16.4975 15.7479 15.826 15.7479 14.9977V9.74852C15.7479 8.92022 15.0765 8.24875 14.2482 8.24875Z" stroke="#C9A96E" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M5.25 8.24872V5.24918C5.25 4.25477 5.64503 3.30109 6.34818 2.59794C7.05134 1.89478 8.00502 1.49976 8.99943 1.49976C9.99384 1.49976 10.9475 1.89478 11.6507 2.59794C12.3538 3.30109 12.7489 4.25477 12.7489 5.24918V8.24872" stroke="#C9A96E" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_247_3368">
                        <rect width="17.9972" height="17.9972" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  data-layer="button" 
                  className="Button size-4 left-[246.01px] top-[17.08px] absolute inline-flex flex-col justify-start items-start"
                >
                  <div data-svg-wrapper data-layer="Eye" className="Eye relative">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clip-path="url(#clip0_247_3372)">
                        <path d="M1.54687 9.25957C1.48438 9.09121 1.48438 8.90601 1.54687 8.73765C2.15555 7.26177 3.18876 5.99985 4.5155 5.11188C5.84223 4.22391 7.40276 3.74988 8.99923 3.74988C10.5957 3.74988 12.1562 4.22391 13.483 5.11188C14.8097 5.99985 15.8429 7.26177 16.4516 8.73765C16.5141 8.90601 16.5141 9.09121 16.4516 9.25957C15.8429 10.7355 14.8097 11.9974 13.483 12.8853C12.1562 13.7733 10.5957 14.2473 8.99923 14.2473C7.40276 14.2473 5.84223 13.7733 4.5155 12.8853C3.18876 11.9974 2.15555 10.7355 1.54687 9.25957Z" stroke="white" stroke-opacity="0.4" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M8.9977 11.2483C10.2402 11.2483 11.2474 10.2411 11.2474 8.99862C11.2474 7.75617 10.2402 6.74896 8.9977 6.74896C7.75525 6.74896 6.74805 7.75617 6.74805 8.99862C6.74805 10.2411 7.75525 11.2483 8.9977 11.2483Z" stroke="white" stroke-opacity="0.4" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
                      </g>
                      <defs>
                        <clipPath id="clip0_247_3372">
                          <rect width="17.9972" height="17.9972" fill="white"/>
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                </button>
              </div>
            </div>
            <div data-layer="Container" className="Container w-72 h-20 left-[295.99px] top-0 absolute inline-flex flex-col justify-start items-start gap-2">
              <div data-layer="label" className="Label self-stretch h-5 relative">
                <div data-layer="Confirm Password" className="ConfirmPassword left-0 top-[-0.70px] absolute justify-start text-white/70 text-sm font-medium font-['Poppins'] leading-5">Confirm Password</div>
              </div>
              <div data-layer="Container" className="Container self-stretch h-14 relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  className="Input w-72 h-14 px-12 py-3.5 left-0 top-0 absolute bg-zinc-900 outline outline-[1.30px] outline-offset-[-1.30px] outline-white/10 inline-flex justify-start items-center overflow-hidden text-white/50 text-sm font-normal font-['Poppins'] focus:outline-orange-300 transition-colors"
                  required
                />
                <div data-svg-wrapper data-layer="Lock" className="Lock left-[15.99px] top-[17.08px] absolute pointer-events-none">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_247_3381)">
                      <path d="M14.2482 8.24875H3.74977C2.92147 8.24875 2.25 8.92022 2.25 9.74852V14.9977C2.25 15.826 2.92147 16.4975 3.74977 16.4975H14.2482C15.0765 16.4975 15.7479 15.826 15.7479 14.9977V9.74852C15.7479 8.92022 15.0765 8.24875 14.2482 8.24875Z" stroke="#C9A96E" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M5.25 8.24872V5.24918C5.25 4.25477 5.64503 3.30109 6.34818 2.59794C7.05134 1.89478 8.00502 1.49976 8.99943 1.49976C9.99384 1.49976 10.9475 1.89478 11.6507 2.59794C12.3538 3.30109 12.7489 4.25477 12.7489 5.24918V8.24872" stroke="#C9A96E" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
                    </g>
                    <defs>
                      <clipPath id="clip0_247_3381">
                        <rect width="17.9972" height="17.9972" fill="white"/>
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  data-layer="button" 
                  className="Button size-4 left-[246.01px] top-[17.08px] absolute inline-flex flex-col justify-start items-start"
                >
                  <div data-svg-wrapper data-layer="Eye" className="Eye relative">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <g clip-path="url(#clip0_247_3385)">
                        <path d="M1.54687 9.25957C1.48438 9.09121 1.48438 8.90601 1.54687 8.73765C2.15555 7.26177 3.18876 5.99985 4.5155 5.11188C5.84223 4.22391 7.40276 3.74988 8.99923 3.74988C10.5957 3.74988 12.1562 4.22391 13.483 5.11188C14.8097 5.99985 15.8429 7.26177 16.4516 8.73765C16.5141 8.90601 16.5141 9.09121 16.4516 9.25957C15.8429 10.7355 14.8097 11.9974 13.483 12.8853C12.1562 13.7733 10.5957 14.2473 8.99923 14.2473C7.40276 14.2473 5.84223 13.7733 4.5155 12.8853C3.18876 11.9974 2.15555 10.7355 1.54687 9.25957Z" stroke="white" stroke-opacity="0.4" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M8.9977 11.2483C10.2402 11.2483 11.2474 10.2411 11.2474 8.99862C11.2474 7.75617 10.2402 6.74896 8.9977 6.74896C7.75525 6.74896 6.74805 7.75617 6.74805 8.99862C6.74805 10.2411 7.75525 11.2483 8.9977 11.2483Z" stroke="white" stroke-opacity="0.4" stroke-width="1.49977" stroke-linecap="round" stroke-linejoin="round"/>
                      </g>
                      <defs>
                        <clipPath id="clip0_247_3385">
                          <rect width="17.9972" height="17.9972" fill="white"/>
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                </button>
              </div>
            </div>
          </div>
          
          <label data-layer="label" className="Label self-stretch h-6 inline-flex justify-start items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleChange}
              className="sr-only"
            />
            <div data-svg-wrapper data-layer="input" className="Input relative">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="0.5" y="0.5" width="18.9812" height="18.9812" rx="1.5" fill="#1A1A1A"/>
                <rect x="0.5" y="0.5" width="18.9812" height="18.9812" rx="1.5" stroke="#C9A96E"/>
              </svg>
              {formData.agreeToTerms && (
                <svg className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 6L4.5 8.5L10 3" stroke="#C9A96E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              )}
            </div>
            <div data-layer="span" className="Span w-[496.82px] h-6 relative">
              <div data-layer="I agree to the" className="IAgreeToThe left-0 top-[0.89px] absolute justify-start text-white/60 text-sm font-medium font-['Poppins'] leading-5">I agree to the </div>
              <button type="button" data-layer="button" className="Button w-32 h-6 left-[95.61px] top-0 absolute">
                <div data-layer="Terms of Service" className="TermsOfService left-0 top-[-0.70px] absolute text-center justify-start text-orange-300 text-base font-medium font-['Poppins'] leading-6">Terms of Service</div>
              </button>
              <div data-layer="and confirm that I am 18 years or older" className="AndConfirmThatIAm18YearsOrOlder left-[228.36px] top-[0.89px] absolute justify-start text-white/60 text-sm font-medium font-['Poppins'] leading-5"> and confirm that I am 18 years or older</div>
            </div>
          </label>
          
          <button type="submit" data-layer="button" className="Button self-stretch h-12 relative bg-orange-300">
            <div data-layer="Create Account" className="CreateAccount left-[213.69px] top-[16.29px] absolute text-center justify-start text-neutral-900 text-xs font-medium font-['Poppins'] uppercase leading-5 tracking-[2.56px]">Create Account</div>
          </button>
        </form>
        
        <div data-layer="p" className="P w-[575.99px] h-6 left-0 top-[862.77px] absolute">
          <div data-layer="Already have an account?" className="AlreadyHaveAnAccount left-[164.48px] top-[0.59px] absolute text-center justify-start text-white/50 text-sm font-normal font-['Poppins'] leading-5">Already have an account? </div>
          <Link to="/login" data-layer="button" className="Button w-14 h-6 left-[354.05px] top-0 absolute">
            <div data-layer="Sign In" className="SignIn left-[-40px] top-[-0.70px] absolute text-center justify-start text-orange-300 text-base font-medium font-['Poppins'] leading-6">Sign In</div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;