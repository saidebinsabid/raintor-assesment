import React from "react";
import { MdOutlineArrowCircleDown } from "react-icons/md";
import WorkProcessCard from "../Components/WorkProcessCard";
const WorkProcess = () => {
  return (
    <div className="w-11/12 mx-auto bg-black text-white rounded-2xl py-16 px-4 lg:px-8">
      <div className="flex justify-between items-center w-full">
        <div className="flex items-center gap-2">
          <MdOutlineArrowCircleDown className="text-white" size={35} />
          <div className="border-2 border-white px-5  rounded-full">
            <h1 className="inline whitespace-nowrap text-base">Work Process</h1>
          </div>
        </div>
        <h1 className="text-3xl lg:text-7xl text-center w-full">
          My Work Process
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-12">
        <WorkProcessCard></WorkProcessCard>
      </div>
    </div>
  );
};

export default WorkProcess;
