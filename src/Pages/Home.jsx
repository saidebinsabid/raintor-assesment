import React from "react";
import { MdCall } from "react-icons/md";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import heroBg from "../assets/heroBg.png";

const Home = () => {
  return (
    <div
      className="w-11/12 mx-auto bg-cover bg-center bg-no-repeat dark:text-white"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div>
        <h1 className="font-extrabold text-3xl lg:text-7xl leading-relaxed tracking-wider">
          Trusted{" "}
          <span className="bg-black py-2 px-5 text-white rounded-2xl">
            Partner
          </span>{" "}
          for <br /> Your Website{" "}
          <span className="bg-black py-2 px-5 text-white rounded-2xl">
            Developer.
          </span>
        </h1>
      </div>

      <div className="mt-8 space-y-4 lg:ml-48">
        <h1 className="font-medium">
          Building the worlds best marketing websites for over a decade. <br />{" "}
          Your trusted partner for strategy, design, and dev.
        </h1>
        <div className="inline-flex items-center gap-3 border-2 px-6 py-3 rounded-full relative">
          <div className="border-2 rounded-full p-1 absolute -left-0.5 top-1/2 transform -translate-y-1/2">
            <MdCall className="text-black dark:text-white" size={22} />
          </div>
          <h1 className="pl-6">Schedule a Call</h1>
        </div>
      </div>

      <div className="hidden lg:inline-block -rotate-90 transform origin-left space-y-2 mt-2 ml-6">
        <div>
          <h1 className="text-lg">@williamrey</h1>
        </div>
        <div className="flex gap-4">
          <hr className="w-8 border-1 border-black" />
          <FaFacebook size={26} />
          <AiFillInstagram size={26} />
          <FaTwitter size={26} />
        </div>
      </div>
    </div>
  );
};

export default Home;
