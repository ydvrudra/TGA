import React from "react";
import AboutUsImage from '../images/About Us Section Image.svg';


const AboutTga = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between px-6 lg:px-24 bg-white my-10">
      {/* Text Content */}
      <div className="flex-1 md:mr-6">
        <h3 className="text-lg font-bold uppercase mb-2">About Tga</h3>
        <hr className="border-b-2 border-primary w-10" />
        <h2 className="text-sm font-bold uppercase mb-2">Discover the Untamed – Adventure Redefined with TGA
</h2>
         <p className="text-[#424241] font-museo font-light text-xxs"> Discover off-beat, immersive experiences in Madhya Pradesh's untamed beauty. From glamping under starlit skies to tree tent camping and thrilling safaris, The Gypsy Adventures offers sustainable escapes designed to reconnect you with nature. Explore. Experience. Evolve.
.</p>
        

        {/* Committed to the Land */}
        <div className="flex items-start my-4">
          <img
            src="https://img.icons8.com/ios-filled/50/6ea561/leaf.png"
            alt="Committed Icon"
            className="w-6 h-6 mt-1 mr-3"
          />
         <div className="flex flex-col">
         <h2 className="text-sm font-bold uppercase mb-2">Experience Beyond the Ordinary</h2>
          <p className="text-[#424241] font-museo font-light text-xxs">
          From glamping under starry skies to trekking through untamed trails, discover adventures that reconnect you with nature and leave you with stories worth sharing.
          </p>
         </div>
        
        </div>

        {/* Journey with Purpose */}
        <div className="flex items-start">
          <img
            src="https://img.icons8.com/ios-filled/50/6ea561/road.png"
            alt="Journey Icon"
            className="w-6 h-6 mt-1 mr-3"
          />
          <div className="flex flex-col">
            <h2 className="text-sm font-bold uppercase mb-2">Adventures That Redefine Experiences</h2>
            <p className="text-[#424241] font-museo font-light text-xxs">
            Discover the True Essence of Adventure Travel – Sustainable, Immersive, and Uniquely Tailored to Explore Madhya Pradesh’s Hidden Gems.
            </p>
          </div>
        </div>
      </div>

      {/* Image Content */}
      <div className="flex-1 mt-6 lg:mt-0">
        <img
          src={AboutUsImage}
          alt="Scenic Destination"
          className="w-full h-72 rounded-lg object-cover"
        />
      </div>
    </div>
  );
};

export default AboutTga;
