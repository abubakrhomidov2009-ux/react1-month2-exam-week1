import React from 'react';
import logo2 from "../../assets/icons/Logo (2).png"
import icon1 from "../../assets/images/Icon (2).png"
import icon2 from "../../assets/icons/Vector (Stroke).png"
import icon3 from "../../assets/images/Subtract.png"
import pic from "../../assets/images/Buttons Container.png"

const NAV_LINKS = [
  { label: 'Home', href: '#' },
  { label: 'Careers', href: '#' },
  { label: 'About', href: '#' },
  { label: 'Security', href: '#' },
];

const CONTACT_ITEMS = [
  {
    id: 'email',
    type: 'link',
    href: 'mailto:hello@skillbridge.com',
    text: 'hello@skillbridge.com',
    icon: icon1, 
  },
  {
    id: 'phone',
    type: 'link',
    href: 'tel:+9191813232309',
    text: '+91 91813 23 2309',
    icon: icon2,
  },
  {
    id: 'location',
    type: 'text',
    text: 'Somewhere in the World',
    icon: icon3,
  },
];

const SOCIAL_LINKS = [
  { id: 'facebook', href: '#' },
  { id: 'twitter', href: '#' },
  { id: 'linkedin', href: '#' },
];

export const Footer = () => {
  return (
    <footer className="bg-[#111111] text-white pt-16 pb-8 px-4 md:px-12 max-w-360 mx-auto w-full font-sans select-none">
      <div className="flex flex-col items-center text-center">
        
        <div className="flex items-center gap-2 mb-6">
          <img src={logo2} alt="" />
        </div>

        <nav className="flex flex-wrap justify-center gap-6 md:gap-8 text-sm text-neutral-300 font-light mb-10">
          {NAV_LINKS.map((link, idx) => (
            <a key={idx} href={link.href} className="transition-none">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="w-full max-w-4xl border-y border-neutral-800/60 py-5 mb-12 flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-10 text-xs md:text-sm text-neutral-300 font-light">
          {CONTACT_ITEMS.map((item) => {
            const content = (
              <>
              <img src={item.icon} alt="" />
                
                <span>{item.text}</span>
              </>
            );

            if (item.type === 'link') {
              return (
                <p key={item.id} href={item.href} className="flex items-center gap-2 transition-none">
                  {content}
                  {}
                </p>
              );
            }
            return (
              <span key={item.id} className="flex items-center gap-2">
                {content}
              </span>
            );
          })}
        </div>

        <div className="w-full bg-[#1A1A1A]/40 border border-neutral-800 rounded-full py-3.5 px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex gap-2.5">
            <img src={pic} alt="" />
          </div>

          <p className="text-xs text-neutral-400 font-light order-3 md:order-2">
            YourBank All Rights Reserved
          </p>

          <div className="flex items-center gap-3 text-xs text-neutral-400 font-light order-2 md:order-3">
            <p href="#" className="transition-none">Privacy Policy</p>
            <span className="text-neutral-800">|</span>
            <p href="#" className="transition-none">Terms of Service</p>
          </div>

        </div>

      </div>
    </footer>
  );
};