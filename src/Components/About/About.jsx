import React from "react";
import AboutImg from "../../assets/agency-banner-img.png";
import { IoArrowForward } from "react-icons/io5";
const About = () => {
  return (
    <div
      id="About"
      className="text-white md:flex overflow-hidden items-center md:flex-wrap md:justify-center bg-black shadow-xl mx-0 md:mx-20 bg-opacity-30 rounded-lg p-12"
    >
      <div>
        <h2 className="text-2xl md:text-4xl font-bold">About Me</h2>
        <div className="md:flex flex-wrap flex-col md:flex-row items-center">
          <img className="md:h-80" src={AboutImg} alt="About img" />

          <ul>
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />

              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Frontend developer
                </h1>
                <p className="text-sm md:text-md leading-tight">
                  Hi, I'm Aaditya Kumar Lall, a passionate Web Developer specializing in the MERN stack.
                   Currently, I'm a 4th year Computer Science and Engineering student,
                    combining my academic knowledge with practical skills
                     to build dynamic and responsive web applications.
                </p>
              </span>
            </div>
            <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />

              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Backend developer
                </h1>
                <p className="text-sm md:text-md leading-tight">
                  For the backend of web applications, I focus on building efficient and scalable server-side logic using Node.js,
                  Express.js, and MongoDB
                  between the frontend and backend, delivering seamless user experiences.
                </p>
              </span>
            </div>
            {/* <div className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />

              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Problem Solving
                </h1>
                <p className="text-sm md:text-md leading-tight">
                With a strong foundation in Java,Python,JavaScript and proficiency in C++
                . My journey as a developer has been driven by my enthusiasm for problem-solving and continuous learning.
                </p>
              </span>
            </div> */}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
