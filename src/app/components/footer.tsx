import React from "react";
import { FaGithub, FaFacebook, FaLinkedin, FaGlobe } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-green-500 text-black py-4">
      <div className="flex flex-col items-center gap-2">
        {/* Icons */}
        <div className="flex gap-6 text-2xl">
          <a
            href="https://github.com/Ali hasnain"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://vercel.com/Ali hasnain"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGlobe />
          </a>

          <a
            href="https://www.linkedin.com/in/Hafiz Ali hasnain"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://www.facebook.com/Hafiz Ali hasnain"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebook />
          </a>
        </div>

        {/* Text */}
        <p className="text-sm font-medium text-center">
          © All Rights Reserved <br />
          Ali Hasnain
        </p>
      </div>
    </footer>
  );
};

export default Footer;
