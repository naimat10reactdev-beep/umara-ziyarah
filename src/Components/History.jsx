import React from 'react';
import ghamamah from "../assets/images/ghamamah.png.webp"

const History = () => {
  return (
    <section className="w-full bg-[#F4F4F4] min-h-[500px] flex flex-col md:flex-row">
   
      <div className="w-full md:w-1/2 relative min-h-[350px] md:min-h-auto">
        <img 
          src={ghamamah}
          alt="Historical sites near Prophet's Mosque in Madinah" 
          className="w-full h-full object-cover"
        />
      </div>


      <div className="w-full md:w-1/2 bg-[#F9F9F9] flex flex-col justify-center px-8 py-12 md:px-16 lg:px-36">
        <div className="max-w-xl">
    
          <h1 className="text-2xl md:text-3xl font-bold text-[#111111] leading-tight mb-6">
            The Historical Sites in the Prophetic Biography Forum
          </h1>
        
          <p className="text-sm md:text-base text-[#444444] leading-relaxed mb-8">
            The forum is a national initiative by Saudi Arabia to document and study 
            the Prophet Muhammad's (peace be upon him) life systematically, using 
            modern technologies to preserve and share his biography. It highlights the 
            role of the King Abdulaziz Foundation For Research and Archives in 
            preserving historical heritage, supporting scientific projects, and ensuring 
            the accurate documentation of the Prophet's life for future generations.
          </p>
          
          
          <button 
            onClick={() => console.log('Learn more clicked')}
            className="inline-block bg-[#1E6B5F] hover:bg-[#164E45] text-white text-sm font-medium py-3 px-10 rounded-full transition-colors duration-300 shadow-sm"
          >
            Learn more
          </button>
        </div>
      </div>

    </section>
  );
};

export default History;