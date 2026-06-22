import React from "react";
import { Users, Globe, Mic, Handshake } from "lucide-react";

const Packages = () => {
  const statsData = [
    {
      id: 1,
      number: "50,000+",
      label: "Visitors",
      icon: <Users className="w-8 h-8 md:w-10 md:h-10 text-amber-700" />,
    },
    {
      id: 2,
      number: "150",
      label: "Exhibitors",
      icon: <Globe className="w-8 h-8 md:w-10 md:h-10 text-amber-700" />,
    },
    {
      id: 3,
      number: "160+",
      label: "Speakers",
      icon: <Mic className="w-8 h-8 md:w-10 md:h-10 text-amber-700" />,
    },
    {
      id: 4,
      number: "5,500+",
      label: "Agreements",
      icon: <Handshake className="w-8 h-8 md:w-10 md:h-10 text-amber-700" />,
    },
  ];

  return (
    <section className="bg-[#E6E1D6] py-12 md:py-16 px-4 sm:px-6 md:px-12">
      <div className="w-full max-w-8xl mx-auto lg:px-20">
        <h2 className="text-2xl sm:text-3xl md:text-5xl text-[#4A2E4B] mb-10 md:mb-12 text-center md:text-left">
          Umrah & Ziyarah Forum 2026 In Numbers
        </h2>

      
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {statsData.map((stat) => (
            <div
              key={stat.id}
              className="flex items-center gap-4 w-full justify-start"
            >
          
              <div className="flex items-center justify-center w-16 h-16 md:w-[96px] md:h-[85px] bg-white shadow-sm clip-hexagon">
                {stat.icon}
              </div>

              
              <div className="text-left">
                <div className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#4A2E4B]">
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Packages;