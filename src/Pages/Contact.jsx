import React from "react";
import { MdOutlineArrowCircleDown, MdCall } from "react-icons/md";
import ContactCard from "../Components/ContactCard";
import vectore from "../assets/Vector.png";
const Contact = () => {
  return (
    <div
      className="w-11/12 mx-auto py-16 px-4 lg:px-8 bg-cover bg-center bg-no-repeat dark:text-white"
      style={{ backgroundImage: `url(${vectore})` }}
    >
      <div className="flex items-center mb-6">
        <MdOutlineArrowCircleDown className="text-black dark:text-white" size={35} />
        <div className="border-2 border-black dark:border-white px-5 rounded-full ml-2">
          <h1 className="inline whitespace-nowrap text-base">Contact</h1>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-between gap-12">
        <div className="flex-[1.5] space-y-6">
          <h1 className="font-bold text-3xl lg:text-7xl leading-relaxed tracking-wider">
            Interested in <br />
            <span className="bg-black py-2 px-5 text-white rounded-2xl">
              work
            </span>{" "}
            together?
          </h1>
          <p className="font-medium leading-relaxed">
            We start every new client interaction with an in-depth discovery{" "}
            <br />
            call where we get to know each other.
          </p>
          <div className="inline-flex items-center gap-3 border-2 px-6 py-3 rounded-full relative">
            <div className="border-2 rounded-full p-1 absolute -left-0.5 top-1/2 transform -translate-y-1/2">
              <MdCall className="text-black dark:text-white" size={22} />
            </div>
            <h1 className="pl-6">Schedule a Call</h1>
          </div>
        </div>
        <div className="flex-1 max-w-[400px]">
          <ContactCard />
        </div>
      </div>
    </div>
  );
};

export default Contact;
