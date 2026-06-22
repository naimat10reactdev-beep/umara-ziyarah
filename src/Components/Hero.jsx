import React from "react";
import umrahVideo from "../assets/video/umrah and ziyarah.mp4";
import overlay from "../assets/images/overlay.png";

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden">
  
      <video
        src={umrahVideo}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

    
      <div className="absolute inset-0">
        <img
          src={overlay}
          alt="overlay"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 flex items-center h-[450px] sm:h-[550px] lg:h-[577px]">
        <div className="w-full px-4 sm:px-8 md:px-16 lg:px-32">
          <h1 className="text-[#5A2868] leading-none font-medium">
            <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-[80px]">
              Thank you for attending
            </span>

            <span className="block mt-2 text-4xl sm:text-5xl md:text-6xl lg:text-[80px]">
              Umrah & Ziyarah
            </span>

            <span className="block mt-2 text-4xl sm:text-5xl md:text-6xl lg:text-[80px]">
              Forum 2026
            </span>
          </h1>

       
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              className="
              w-full sm:w-auto
              bg-[#6D8FA8]
              text-white
              px-6 md:px-10
              py-3 md:py-4
              text-sm md:text-base
              font-medium
              transition-all
              duration-300
              hover:bg-[#5f8097]
              [clip-path:polygon(8%_0,92%_0,100%_50%,92%_100%,8%_100%,0_50%)]
              "
            >
              Enquire to Exhibit and Sponsor
            </button>

            <button
              className="
              w-full sm:w-auto
              bg-[#2F7D73]
              text-white
              px-6 md:px-10
              py-3 md:py-4
              text-sm md:text-base
              font-medium
              transition-all
              duration-300
              hover:bg-[#26685f]
              [clip-path:polygon(8%_0,92%_0,100%_50%,92%_100%,8%_100%,0_50%)]
              "
            >
              Register Your Interest
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;