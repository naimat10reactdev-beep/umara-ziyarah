import React, { useState } from "react";
import logo from "../assets/images/logo.svg";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 py-4">
        <nav className="flex items-center justify-between">
       
          <div className="flex items-center gap-3 sm:gap-5">
            <img
              src={logo}
              alt="Logo"
              className="h-12 sm:h-16 lg:h-[73px] object-contain"
            />

            <div className="hidden md:block w-px h-14 bg-gray-300" />

            <div className="hidden md:block leading-tight">
              <p className="text-sm lg:text-base text-gray-900">
                King Salman International
              </p>
              <p className="text-sm lg:text-base text-gray-900">
                Convention Center
              </p>
              <p className="text-sm lg:text-base text-gray-900">
                Almadinah, 30 March - 1 April
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-8 text-[16px] text-gray-800 font-medium">
              <li className="cursor-pointer hover:text-green-700">
                Attend
              </li>

              <li className="cursor-pointer hover:text-green-700">
                Exhibit
              </li>

              <li className="cursor-pointer hover:text-green-700">
                Programme
              </li>

              <li className="cursor-pointer hover:text-green-700">
                Recap
              </li>

              <li className="cursor-pointer hover:text-green-700">
                Resources
              </li>
            </ul>

            <div className="flex items-center gap-3">
              <button
                className="
                bg-[#2F7D73]
                text-white
                px-6 xl:px-8
                py-3
                text-sm xl:text-base
                font-medium
                transition-all
                duration-300
                hover:bg-[#26685f]
                [clip-path:polygon(8%_0,92%_0,100%_50%,92%_100%,8%_100%,0_50%)]
                "
              >
                Register Your Interest to Attend
              </button>

              <button
                className="
                h-12
                w-16
                bg-[#8FA0AA]
                text-white
                font-semibold
                [clip-path:polygon(20%_0,80%_0,100%_50%,80%_100%,20%_100%,0_50%)]
                "
              >
                AR
              </button>
            </div>
          </div>

        
          <button
            className="lg:hidden text-3xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </nav>

     
        {menuOpen && (
          <div className="lg:hidden mt-4 border-t pt-4">
            <div className="mb-4 leading-tight">
              <p className="text-sm text-gray-900">
                King Salman International
              </p>
              <p className="text-sm text-gray-900">
                Convention Center
              </p>
              <p className="text-sm text-gray-900">
                Almadinah, 30 March - 1 April
              </p>
            </div>

            <ul className="flex flex-col gap-4 text-gray-800 font-medium">
              <li>Attend</li>
              <li>Exhibit</li>
              <li>Programme</li>
              <li>Recap</li>
              <li>Resources</li>
            </ul>

            <div className="flex flex-col gap-3 mt-6">
              <button
                className="
                bg-[#2F7D73]
                text-white
                py-3
                px-4
                text-sm
                [clip-path:polygon(8%_0,92%_0,100%_50%,92%_100%,8%_100%,0_50%)]
                "
              >
                Register Your Interest to Attend
              </button>

              <button
                className="
                h-12
                w-20
                bg-[#8FA0AA]
                text-white
                font-semibold
                [clip-path:polygon(20%_0,80%_0,100%_50%,80%_100%,20%_100%,0_50%)]
                "
              >
                AR
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;