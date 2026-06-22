import React from "react";
import salman from "../assets/images/salman.webp";
import aslam from "../assets/images/aslam.webp";
import alsalman from "../assets/images/alsalman.webp";
import Faisal from "../assets/images/Faisal.jpeg";

const speakersData = [
  {
    id: 1,
    name: "Dr. Abdullah Assiri",
    role: "Deputy Minister for Population Health",
    company: "Ministry of Health",
    description:
      "Current Undersecretary of Public Health (2025-Present) and Adviser on Infectious Diseases.",
    image: salman,
  },
  {
    id: 2,
    name: "Faizan Aslam",
    role: "Founder & CEO",
    company: "Bookme - Pakistan",
    description:
      "Founded Bookme, Pakistan's leading digital ticketing and travel platform with 14M+ users, pioneering electronic ticketing across transport.",
    image: aslam,
  },
  {
    id: 3,
    name: "AlAnoud Al-Salman",
    role: "Senior Director Business Development",
    company: "Microsoft Saudi Arabia",
    description:
      "Driving national digital transformation through strategic partnerships at Microsoft, empowering governments to scale.",
    image: alsalman,
  },
  {
    id: 4,
    name: "Faisal Aldawish",
    role: "CEO - Investment and Partnerships Sector",
    company: "Royal Commission for Makkah City and Holy Sites",
    description:
      "Driving large-scale public and private sector transformation across defense, infrastructure, and investment for over 20 years.",
    image: Faisal,
  },
];

export default function SpeakersSection() {
  return (
    <section className="bg-[#fcfbfe] py-16 px-4 md:px-36 font-sans">
      <div className="max-w-8xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-[#4a235a] text-center mb-12 tracking-wide">
          Featured Speakers from 2026
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {speakersData.map((speaker) => (
            <div
              key={speaker.id}
              className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className="bg-[#85878a] h-72 overflow-hidden flex items-end justify-center relative">
                <img
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>

              <div className="bg-[#4a235a] text-white p-5 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-1 tracking-wide">
                    {speaker.name}
                  </h3>
                  <p className="text-xs font-semibold text-purple-200 mb-0.5">
                    {speaker.role}
                  </p>
                  <p className="text-xs text-purple-300 mb-4 font-medium">
                    {speaker.company}
                  </p>
                  <hr className="border-purple-700 mb-4" />
                  <p className="text-xs text-gray-200 leading-relaxed font-light line-clamp-4">
                    {speaker.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}