import React, { useState } from "react";
import { Link } from "react-router-dom";
import imgFooter from "../assets/images/imgFooter.png";
import TermsOfService from "./TermsOfService";

const BodyFooter = () => {
  const [showTerms, setShowTerms] = useState(false);
  return (
    <>
      <footer
        data-layer="footer"
        className="Footer w-full bg-neutral-950 border-t border-white/5"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 lg:px-24 pt-12 md:pt-16 pb-6 flex flex-col gap-10">
        <div
          data-layer="div"
          className="Div w-full flex flex-col md:flex-row justify-between items-start gap-10"
        >
          {/* Brand */}
          <div data-layer="Container" className="Container w-full md:w-72">
            <div className="relative w-full">
              <img
                data-layer="img"
                className="Img w-28 h-12 object-contain"
                src={imgFooter}
                alt="Cartel's logo"
              />
              <div data-layer="p" className="P mt-5">
                <div
                  data-layer="Premium craft mixers and elite bar catering. Excel"
                  className="PremiumCraftMixersAndEliteBarCateringExcel text-white/40 text-sm font-normal font-['Poppins'] leading-6 max-w-sm"
                >
                  Premium craft mixers and elite bar catering. Excellence in
                  every drop.
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div
            data-layer="Container"
            className="Container w-full sm:w-56 md:w-32 flex flex-col gap-6"
          >
            <div data-layer="h4" className="H4">
              <div
                data-layer="Quick Links"
                className="QuickLinks text-orange-300 text-xs font-medium font-['Poppins'] uppercase leading-4 tracking-[2.80px]"
              >
                Quick Links
              </div>
            </div>

            <div
              data-layer="ul"
              className="Ul flex flex-col justify-start items-start gap-3"
            >
              {["Bar Cartel's", "Shop the Range", "Our Story", "Contact"].map(
                (label) => (
                  <button
                    key={label}
                    data-layer="button"
                    className="text-left text-white/40 hover:text-white transition text-base font-medium font-['Poppins'] leading-6"
                    type="button"
                  >
                    {label}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Get in Touch */}
          <div
            data-layer="Container"
            className="Container w-full sm:w-80 md:w-44 flex flex-col gap-6"
          >
            <div data-layer="h4" className="H4">
              <div
                data-layer="Get in Touch"
                className="GetInTouch text-orange-300 text-xs font-medium font-['Poppins'] uppercase leading-4 tracking-[2.80px]"
              >
                Get in Touch
              </div>
            </div>

            <div
              data-layer="Container"
              className="Container flex flex-col justify-start items-start gap-4"
            >
              <a
                data-layer="a"
                className="A flex items-center gap-3 text-white/40 hover:text-white transition text-sm font-normal font-['Poppins'] leading-5"
                href="mailto:hello@cartels.com.au"
              >
                <span data-svg-wrapper data-layer="Mail" className="Mail">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_316_170)">
                      <path
                        d="M13.3276 2.66553H2.66552C1.92946 2.66553 1.33276 3.26222 1.33276 3.99828V11.9948C1.33276 12.7309 1.92946 13.3276 2.66552 13.3276H13.3276C14.0636 13.3276 14.6603 12.7309 14.6603 11.9948V3.99828C14.6603 3.26222 14.0636 2.66553 13.3276 2.66553Z"
                        stroke="#C9A96E"
                        strokeWidth="1.33275"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M14.6603 4.66455L8.6829 8.4629C8.47717 8.5918 8.23931 8.66016 7.99654 8.66016C7.75376 8.66016 7.5159 8.5918 7.31017 8.4629L1.33276 4.66455"
                        stroke="#C9A96E"
                        strokeWidth="1.33275"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_316_170">
                        <rect
                          width="15.9931"
                          height="15.9931"
                          fill="white"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </span>
                <span data-layer="hello@cartels.com.au" className="HelloCartelsComAu">
                  hello@cartels.com.au
                </span>
              </a>

              <a
                data-layer="a"
                className="A flex items-center gap-3 text-white/40 hover:text-white transition text-sm font-normal font-['Poppins'] leading-5"
                href="https://instagram.com/cartels"
                target="_blank"
                rel="noreferrer"
              >
                <span
                  data-svg-wrapper
                  data-layer="Instagram"
                  className="Instagram"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_316_175)">
                      <path
                        d="M11.3284 1.33276H4.66465C2.8245 1.33276 1.33276 2.8245 1.33276 4.66465V11.3284C1.33276 13.1686 2.8245 14.6603 4.66465 14.6603H11.3284C13.1686 14.6603 14.6603 13.1686 14.6603 11.3284V4.66465C14.6603 2.8245 13.1686 1.33276 11.3284 1.33276Z"
                        stroke="#C9A96E"
                        strokeWidth="1.33275"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M10.6621 7.57677C10.7443 8.13136 10.6496 8.69776 10.3913 9.19541C10.1331 9.69306 9.72456 10.0966 9.22376 10.3487C8.72297 10.6007 8.15544 10.6885 7.60191 10.5994C7.04837 10.5103 6.53702 10.249 6.14058 9.85256C5.74413 9.45611 5.48279 8.94476 5.39372 8.39123C5.30465 7.83769 5.39238 7.27017 5.64445 6.76937C5.89651 6.26858 6.30007 5.86001 6.79772 5.60179C7.29537 5.34357 7.86177 5.24884 8.41636 5.33108C8.98206 5.41497 9.50579 5.67857 9.91018 6.08296C10.3146 6.48734 10.5782 7.01107 10.6621 7.57677Z"
                        stroke="#C9A96E"
                        strokeWidth="1.33275"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M11.6616 4.33154H11.6683"
                        stroke="#C9A96E"
                        strokeWidth="1.33275"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_316_175">
                        <rect
                          width="15.9931"
                          height="15.9931"
                          fill="white"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </span>
                <span data-layer="@cartels" className="Cartels">
                  @cartels
                </span>
              </a>

              <div
                data-layer="span"
                className="Span flex items-center gap-3 text-white/40 text-sm font-normal font-['Poppins'] leading-5"
              >
                <span data-svg-wrapper data-layer="MapPin" className="Mappin">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#clip0_316_181)">
                      <path
                        d="M13.3276 6.66378C13.3276 9.991 9.6365 13.4562 8.39704 14.5264C8.28157 14.6132 8.14101 14.6601 7.99655 14.6601C7.85208 14.6601 7.71152 14.6132 7.59605 14.5264C6.35659 13.4562 2.66553 9.991 2.66553 6.66378C2.66553 5.24991 3.22719 3.89394 4.22695 2.89418C5.22671 1.89442 6.58267 1.33276 7.99655 1.33276C9.41042 1.33276 10.7664 1.89442 11.7661 2.89418C12.7659 3.89394 13.3276 5.24991 13.3276 6.66378Z"
                        stroke="#C9A96E"
                        strokeWidth="1.33275"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M7.99645 8.66281C9.10054 8.66281 9.99558 7.76777 9.99558 6.66368C9.99558 5.55959 9.10054 4.66455 7.99645 4.66455C6.89236 4.66455 5.99731 5.55959 5.99731 6.66368C5.99731 7.76777 6.89236 8.66281 7.99645 8.66281Z"
                        stroke="#C9A96E"
                        strokeWidth="1.33275"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_316_181">
                        <rect
                          width="15.9931"
                          height="15.9931"
                          fill="white"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </span>
                <span data-layer="Melbourne, Australia" className="MelbourneAustralia">
                  Melbourne, Australia
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          data-layer="Container"
          className="Container w-full border-t border-white/5 pt-4 flex flex-col sm:flex-row justify-between items-center gap-3"
        >
          <div data-layer="p" className="P">
            <div
              data-layer="© 2026 Cartel's. All rights reserved."
              className="2026CartelSAllRightsReserved text-white/20 text-xs font-normal font-['Poppins'] leading-4"
            >
              © 2026 Cartel&apos;s. All rights reserved.
            </div>
          </div>
          <div
            data-layer="Container"
            className="Container flex justify-end items-start"
          >
            <button
              data-layer="Terms of Service"
              className="TermsOfService text-center text-white/20 hover:text-white transition text-base font-medium font-['Poppins'] leading-6"
              type="button"
              onClick={() => setShowTerms(true)}
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
    
    {/* Terms of Service Modal */}
    {showTerms && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-neutral-950 border border-white/10 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl md:text-3xl font-medium font-['Playfair_Display'] text-white">
                Terms of Service
              </h2>
              <button
                onClick={() => setShowTerms(false)}
                className="text-white/60 hover:text-white transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            <TermsOfService />
          </div>
        </div>
      </div>
    )}
    </>
  );
};

export default BodyFooter;

