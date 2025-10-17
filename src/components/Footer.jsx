import React from "react";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";

const Footer = () => {
  return (
    <div className="bg-gray-800 text-white py-10">
      <div className="flex flex-col items-center justify-center space-y-4">
        <p>&copy; 2025 Starlight Studios. All rights reserved.</p>
        <p>Data provided by OMDb API.</p>
        <div>
          <a
            href="https://example.com/privacy-policy.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-400 hover:text-red-500 mx-2"
          >
            Privacy Policy
          </a>
          |
          <a
            href="https://example.com/terms.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-400 hover:text-red-500 mx-2"
          >
            Terms of Service
          </a>
          |
          <a
            href="mailto:ashutosh@example.com"
            className="text-red-400 hover:text-red-500 mx-2"
          >
            Contact Us
          </a>
        </div>

        <div>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mx-2 text-white hover:text-blue-500"
          >
            <FacebookIcon />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mx-2 text-white hover:text-blue-400"
          >
            <TwitterIcon />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mx-2 text-white hover:text-pink-500"
          >
            <InstagramIcon />
          </a>
        </div>
        
      </div>
    </div>
  );
};

export default Footer;
