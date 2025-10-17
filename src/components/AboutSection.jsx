import React from "react";

const AboutSection = () => {
  return (
    <div className="bg-gray-800 text-white   py-16 px-4 md:px-7 ">
      <div className="max-w-11xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-8">About Starlight Studios</h2>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-6">
          Founded in 2000, Starlight Studios is a leading film production
          company dedicated to creating unforgettable cinematic experiences. Our
          team of passionate storytellers, directors, and artists work
          tirelessly to bring innovative and diverse stories to life.
        </p>
        <a
          href="https://seinfeldquotes.com"
          className ="text-red-500 hover:text-red-400"
        >
          {" "}
          Learn More{" "}
        </a>
      </div>
    </div>
  );
};

export default AboutSection;
