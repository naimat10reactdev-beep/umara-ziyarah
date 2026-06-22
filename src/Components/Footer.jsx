import React from 'react';
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaTiktok,
  FaYoutube,
  FaLinkedinIn,
  FaFacebookF,
  FaSnapchatGhost
} from 'react-icons/fa';
import { FaSquareThreads } from 'react-icons/fa6';
import logo from "../assets/images/logo.svg";

export default function Footer() {
  return (
    <footer className="bg-[#4a235a] text-white pt-16 pb-8 px-6 md:px-16 font-sans text-left">
      <div className="max-w-8xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12 items-start">

          <div className="flex flex-col items-start space-y-4">
            <div className="flex items-center justify-start">
              <img
                src={logo}
                alt="Logo"
                className="h-[65px] object-contain brightness-0 invert"
              />
            </div>

            <div className="text-xs text-gray-300 space-y-1 pt-4 border-t border-white/10 w-full text-left">
              <p className="font-semibold text-white text-[13px]">King Salman International</p>
              <p className="text-gray-300">Conventional Center, Madinah</p>

              <div className="pt-4 space-y-1 text-gray-400">
                <p>First Day: 10 am to 10 pm</p>
                <p>Second Day: 10 am to 7 pm</p>
                <p>Third Day: 10 am to 7 pm</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start text-left">
            <h3 className="text-[#d4ac0d] text-sm font-semibold mb-4 tracking-wide w-full">
              Quick links
            </h3>
            <ul className="text-xs space-y-3 text-gray-300 w-full">
              <li><a href="#" className="hover:text-white transition block">Ministry of Hajj</a></li>
              <li><a href="#" className="hover:text-white transition block">Nusuk Hajj</a></li>
              <li><a href="#" className="hover:text-white transition block">Vision 2030</a></li>
              <li><a href="#" className="hover:text-white transition block">Pilgrims Experience Program</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-start text-left">
            <h3 className="text-[#d4ac0d] text-sm font-semibold mb-4 tracking-wide w-full">
              Company links
            </h3>
            <ul className="text-xs space-y-3 text-gray-300 w-full">
              <li><a href="#" className="hover:text-white transition block">Accessibility</a></li>
              <li><a href="#" className="hover:text-white transition block">Code of conduct</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-start text-left">
            <h3 className="text-[#d4ac0d] text-sm font-semibold mb-4 tracking-wide w-full">
              Other Links
            </h3>
            <ul className="text-xs space-y-3 text-gray-300 w-full">
              <li><a href="#" className="hover:text-white transition block">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-white transition block">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition block">Terms And Conditions</a></li>
              <li><a href="#" className="hover:text-white transition block">Terms Of Use</a></li>
            </ul>
          </div>

          <div className="flex flex-col items-start text-left lg:col-span-1 min-w-[200px]">
            <h3 className="text-[#d4ac0d] text-sm font-semibold mb-4 tracking-wide w-full">
              For General Enquiries
            </h3>

            <div className="space-y-3 text-xs text-gray-300 w-full flex flex-col">
              <div className="flex items-center space-x-3 w-full">
                <div className="bg-white text-[#4a235a] p-1.5 rounded flex items-center justify-center shrink-0 w-7 h-7">
                  <FaWhatsapp size={16} />
                </div>
                <div>
                  <p className="text-white font-medium">+966 55 595 3750</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 w-full">
                <div className="bg-white text-[#4a235a] p-1.5 rounded flex items-center justify-center shrink-0 w-7 h-7">
                  <FaPhoneAlt size={12} />
                </div>
                <div>
                  <p className="text-white font-medium">+966 11 510 1913</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 w-full">
                <div className="bg-white text-[#4a235a] p-1.5 rounded flex items-center justify-center shrink-0 w-7 h-7">
                  <FaEnvelope size={13} />
                </div>
                <div className="min-w-0">
                  <a
                    href="mailto:UZFcustomerservice@Tahaluf.com"
                    className="text-white hover:underline text-[11px] block truncate"
                  >
                    UZFcustomerservice@Tahaluf.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start text-left">
            <h3 className="text-[#d4ac0d] text-sm font-semibold mb-4 tracking-wide w-full">
              Follow Us
            </h3>

            <div className="flex flex-wrap gap-1.5 justify-start max-w-[150px]">
              <a href="#" className="bg-white text-[#4a235a] w-7 h-7 flex items-center justify-center rounded hover:bg-gray-200 transition"><FaTiktok size={13} /></a>
              <a href="#" className="bg-white text-[#4a235a] w-7 h-7 flex items-center justify-center rounded hover:bg-gray-200 transition"><FaYoutube size={13} /></a>
              <a href="#" className="bg-white text-[#4a235a] w-7 h-7 flex items-center justify-center rounded hover:bg-gray-200 transition text-[11px] font-bold">X</a>
              <a href="#" className="bg-white text-[#4a235a] w-7 h-7 flex items-center justify-center rounded hover:bg-gray-200 transition"><FaSquareThreads size={13} /></a>
              <a href="#" className="bg-white text-[#4a235a] w-7 h-7 flex items-center justify-center rounded hover:bg-gray-200 transition text-[9px] font-bold">Insta</a>
              <a href="#" className="bg-white text-[#4a235a] w-7 h-7 flex items-center justify-center rounded hover:bg-gray-200 transition"><FaLinkedinIn size={13} /></a>
              <a href="#" className="bg-white text-[#4a235a] w-7 h-7 flex items-center justify-center rounded hover:bg-gray-200 transition"><FaFacebookF size={13} /></a>
              <a href="#" className="bg-white text-[#4a235a] w-7 h-7 flex items-center justify-center rounded hover:bg-gray-200 transition"><FaSnapchatGhost size={13} /></a>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-xs text-gray-400">
            Copyright 2026. All right reserved
          </p>
        </div>

      </div>
    </footer>
  );
}