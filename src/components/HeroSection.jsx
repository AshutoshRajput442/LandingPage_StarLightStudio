import React from "react";

const HeroSection = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center h-screen bg-black text-white text-center min-h-[400px]">
      <div className="flex flex-1 flex-col justify-center items-center h-full w-full">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">Starlight Studios</h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl ">
          Crafting cinematic masterpieces that inspire, entertain, and captivate
          audiences worldwide.
        </p>
        <button>
          <p className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300">
            Discover Our Films
          </p>
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
