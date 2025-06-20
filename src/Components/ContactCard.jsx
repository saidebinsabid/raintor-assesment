import React from "react";
import { IoIosSend } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { FaFacebook, FaTwitter } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";

const ContactCard = () => {
  return (
    <form className="space-y-6 bg-black rounded-2xl text-gray-300 px-4 py-8 lg:py-16 lg:px-8 w-full">
      <input
        type="text"
        name="name"
        placeholder="Enter your name"
        className="w-full border-b-2 border-gray-600 bg-transparent py-2 
          focus:outline-none focus:border-[#C5FF41] focus:placeholder-white 
          placeholder-gray-400 transition duration-300"
      />
      <input
        type="email"
        name="email"
        placeholder="Your email address"
        className="w-full border-b-2 border-gray-600 bg-transparent py-2 
          focus:outline-none focus:border-[#C5FF41] focus:placeholder-white 
          placeholder-gray-400 transition duration-300"
      />
      <input
        type="text"
        name="project"
        placeholder="Describe your project"
        className="w-full border-b-2 border-gray-600 bg-transparent py-2 
          focus:outline-none focus:border-[#C5FF41] focus:placeholder-white 
          placeholder-gray-400 transition duration-300"
      />
      <div className="flex justify-between items-center gap-4">
        <div className="border-2 py-2 px-6 rounded-full relative">
          <div className="border-2 rounded-full absolute top-1.5 -left-0.5">
            <IoIosSend className="my-auto mx-auto" size={26} />
          </div>
          <h1 className="ml-8">Send</h1>
        </div>
        <span>or</span>
        <div className="border-2 py-2 px-6 rounded-full relative">
          <div className="border-2 rounded-full absolute top-1.5 -left-0.5">
            <MdEmail className="my-auto mx-auto" size={26} />
          </div>
          <h1 className="ml-8">Send</h1>
        </div>
      </div>
      <div className="flex gap-2 pt-4">
        <h1 className="text-lg">@williamrey</h1>
        <div className="flex items-center gap-4">
          <hr className="w-8 border border-gray-600" />
          <FaFacebook size={26} />
          <AiFillInstagram size={26} />
          <FaTwitter size={26} />
        </div>
      </div>
    </form>
  );
};

export default ContactCard;
