import React from "react";
import vite from "../assets/images/corner-graphic2.svg";
import image from "../assets/images/image.png.webp";

import Card from "./Card";

const Edition = () => {
  return (
    <section className="w-full bg-[#7E97A2] text-white overflow-hidden">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 px-6 sm:px-10 lg:px-[120px] py-16 lg:py-24">

        <div className=" -ml-6 sm:-ml-10 lg:-ml-[120px]">

          <h1 className="text-2xl sm:text-3xl lg:text-5xl font-medium leading-tight lg:px-36">
            Third edition of <br />
            Umrah and Ziyarah
          </h1>

          <div className="flex relative items-start gap-4 mt-0 relative">

            <img
              src={vite}
              alt="corner decoration"
              className="absolute top-0 left-0 w-20 sm:w-24 lg:w-[132px] opacity-80 "
            />

            <p className="text-base sm:text-lg text-gray-100 ml-24 sm:ml-28 lg:ml-36 mt-16">
              King Salman International Convention Center, Madinah Saudi Arabia
            </p>

          </div>
        </div>

     
        <div>
          <p className="text-base sm:text-lg leading-6 text-gray-100">
            Umrah and Ziyarah Forum 2026 represents a landmark gathering where
            Umrah tour operators, investors, developers, hospitality leaders,
            technology innovators, and industry stakeholders unite.
            <br />

            <span className="block mt-4">
              This third edition builds upon the strong foundation established in
              previous years, continuing to drive innovation, foster meaningful
              partnerships, and set new standards of excellence in serving the
              global Muslim community's spiritual journey needs.
            </span>
          </p>

          <button
            className="
              mt-8 sm:mt-10
              bg-[#2F7D73]
              text-white
              px-6 sm:px-8 lg:px-10
              py-3 sm:py-4
              text-base sm:text-lg
              transition-all
              hover:bg-[#26685f]
              [clip-path:polygon(8%_0,92%_0,100%_50%,92%_100%,8%_100%,0_50%)]
            "
          >
            Register Your Interest
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20 px-6 sm:px-10 lg:px-[120px] py-16 lg:py-24">

        <div className="w-full lg:w-1/3 flex justify-center">
          <img
            src={image}
            alt="Speaker"
            className="w-full max-w-sm sm:max-w-md lg:max-w-[449px] object-contain"
          />
        </div>

        <div className="w-full lg:w-1/2">

          <span className="text-6xl sm:text-8xl lg:text-[120px] leading-none text-[#B8C7CE] block">
            "
          </span>

          <h4 className="text-base sm:text-lg lg:text-2xl leading-relaxed text-[#F4F4F4] font-light">
            We are witnessing the launch of the largest global event that brings
            together Umrah and Ziyarah companies and service providers for the
            Guests of Allah, including Umrah performers and visitors.
          </h4>

          <h4 className="mt-6 sm:mt-8 text-base sm:text-lg lg:text-2xl leading-relaxed text-[#F4F4F4] font-light">
            We will strive to make this forum a comprehensive platform for
            exploring opportunities and enhancing the experience. We promise
            that this global event will become an annual gathering of the largest
            Umrah and Ziyarah service providers from around the world.
          </h4>

          <h4 className="mt-10 sm:mt-16 text-base sm:text-lg lg:text-2xl font-medium text-white">
            His Excellency Dr. Tawfiq bin Fawzan Al-Rabiah
          </h4>

          <p className="mt-3 text-xs sm:text-sm text-[#D0D0D0]">
            Minister of Hajj and Umrah, Chairman of the Pilgrim Experience Program Committee
          </p>
        </div>
      </div>

      <Card />
    </section>
  );
};

export default Edition;