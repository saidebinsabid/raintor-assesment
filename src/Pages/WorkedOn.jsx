import React from "react";
import { MdOutlineArrowCircleDown} from "react-icons/md";
import vectore from "../assets/Vector2.png";
import group from '../assets/Group 33.png'

const WorkedOn = () => {
  return (
    <div
      className="w-11/12 mx-auto pt-16 px-4 lg:px-8 bg-cover bg-center bg-no-repeat dark:text-white"
      style={{ backgroundImage: `url(${vectore})` }}
    >
         <div className="flex items-center justify-end">
                <MdOutlineArrowCircleDown className="text-black dark:text-white" size={35} />
                <div className="border-2 border-black dark:border-white px-5 rounded-full">
                  <h1 className="inline whitespace-nowrap text-base">About</h1>
                </div>
              </div>
      <div className="text-center space-y-4">
        <h1 className="font-bold text-3xl lg:text-7xl leading-relaxed tracking-wider">
          I’ve been{" "}
          <span className="bg-black py-2 px-5 text-white rounded-2xl">
            Developing
          </span>
          <br /> Websites since{" "}
          <span className="bg-black py-2 px-5 text-white rounded-2xl">
            2013
          </span>
        </h1>

        <p className="lg:text-lg font-medium">
          We start every new client interaction with an in-depth discovery call
          where we get <br /> to know each other and recommend the best course
          of action.
        </p>
      </div>

      <div className="flex justify-center items-center pt-8">
        <img src={group} alt="tech_icon" />
      </div>
    </div>
  );
};

export default WorkedOn;
