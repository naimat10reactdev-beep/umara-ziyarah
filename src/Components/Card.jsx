



import React from "react";
import cornergraph6 from "../assets/images/corner-graphic6.svg";
import card1Img from "../assets/images/card1.webp";
import card4 from "../assets/images/card4.png.webp";
import card2 from "../assets/images/card2.webp";
import card3 from "../assets/images/card3.webp";


const Card = () => {
  const cards = [
    {
      id: 1,
      image: card1Img,
      title: "World-class Conference",
      description:
        "Gain unparalleled insights from global leaders and visionaries as they share strategies, innovations, and solutions shaping the future of Umrah and Ziyarah.",
    },
    {
      id: 2,
      image:card2,
    
      title: "Insightful Workshops",
      description:
        "Dive into practical, hands-on sessions led by experts, exploring topics like smart pilgrimage, sustainability, and pilgrim-centric hospitality.",
    },
    {
      id: 3,
      image:card3,
      title: "Exhibition Area",
      description:
        "Explore innovative solutions and services from leading organizations in the Umrah and Ziyarah sector.",
    },
    {
      id: 4,
      image:card4,
      title: "Strategic Partnerships",
      description:
        "Connect with key stakeholders and build valuable relationships to drive future collaboration and growth.",
    },
  ];

  return (
    <section
      className="w-full"
      style={{
        backgroundImage: `url(${cornergraph6})`,
    
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="max-w-8xl mx-auto px-4 lg:px-32 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-white overflow-hidden shadow-sm"
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-[320px] object-cover"
              />

              <div className="p-4">
                <h2 className="text-2xl  mb-3 text-black">
                  {card.title}
                </h2>

                <p className="text-gray-700 leading-7">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


export default Card;