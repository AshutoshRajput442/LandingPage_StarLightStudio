import React from "react";

const NewsLetterSection = () => {
  return (
    <div className="py-16  px-4 md:py10 bg-gray-900">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-4xl font-bold  text-gray-100 mb-8">Join Our Newsletter</h1>

        <p className="text-lg text-gray-300 mb-6">
          Stay updated with the latest news and exclusive offers from Starlight
          Studios.
        </p>
        <input type="email" placeholder="Enter your email" className="w-72 flex-1 p-3 bg-gray-700 rounded-l-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500" />
        <button type="submit" className="bg-red-600 hover:bg-red-700 font-bold py-3 rounded-r-lg px-6 transition duration-300">Subscribe</button>
      </div>
    </div>
  );
};
  
export default NewsLetterSection;
