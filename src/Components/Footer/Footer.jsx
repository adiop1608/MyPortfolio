import React from "react";
import { MdOutlineEmail } from "react-icons/md";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <div
      id="Footer"
      className="flex justify-around bg-[#465697] text-white p-10 md:p-12 items-center"
    >
      <div>
        <h1 className="text-2xl md:text-6xl font-bold">Contact</h1>
        <h3 className="text-sm md:text-2xl font-normal">
          Feel Free To reach out!
        </h3>
        <h2 className="text-sm md:text-2xl font-normal"> Contact No. 7980638189</h2>
      </div>

      <ul className="text-sm md:text-xl">
        <li className="flex gap-1 items-center">
          <MdOutlineEmail size={20} />
          aditya0916a@gmail.com
        </li>
      </ul>
        <ul>
        <li className="logo">
          <a href="https://www.linkedin.com/in/aaditya-kumar-lall-221700243/">
          <img src="src/assets/linkedinlogo.png" alt="noopener noreferrer" width="50" />
          </a>
          
        </li>
        <li className="logo" >
          <a href="https://github.com/adiop1608">
          <img src="src/assets/github-mark-white.png" alt="noopener noreferrer" width="100"/>
          </a>
        </li>
        <li className="logo" >
          <a href="https://leetcode.com/u/adityak1602/"target="_blank" rel="noopener noreferrer">
          <img src="src/assets/leetcode.png" alt="Leetcode" width="20"/>
          </a>
        </li>

        </ul>
    </div>
  );
};

export default Footer;
