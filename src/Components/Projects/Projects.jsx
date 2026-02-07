import React from "react";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  return (
    <div id="Projects" className="p-10 md:p-24 text-white ">
      <h1 className="text-2xl md:text-4xl text-white font-bold">Projects</h1>
      <div className="py-12 px-8 flex flex-wrap gap-5">
        <a href="https://github.com/adiop1608/colorpickerapp">
          <ProjectCard
            title="Color-Picker App"
            main="this is a color-picker website created in react js which can be useful for the developers for choosing the right color"
          />
        </a>
        <a href="https://github.com/adiop1608/digitalclock">
          
          <ProjectCard
            title="Digital Clock"
            main="Made This Amazing Digital Clock to practice and understand practical of frontend skills by using the React,Html,css,"
            />
        </a>
                <a href="https://shopsphere-dc9vbf0tj-aadityas-projects-3e0afe5a.vercel.app/">
          
          <ProjectCard
            title="E-Commerce "
            main="Made This Amazing Digital Clock to practice and understand practical of frontend skills by using the React,Html,css,"
            />
        </a>
      </div>
    </div>
  );
};

export default Projects;
