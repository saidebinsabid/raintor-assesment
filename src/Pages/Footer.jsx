import React from "react";

const Footer = () => {
  return (
    <div className="bg-black w-11/12 mx-auto text-white py-12 px-4 md:px-8 lg:px-20 rounded-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4">
          <h1 className="text-[#CCFF02] font-bold text-2xl md:text-3xl">
            DEVLOP.ME
          </h1>
        </div>
        <div className="lg:col-span-7 space-y-8">
          <div>
            <p className="font-bold text-4xl lg:text-6xl leading-tight">
              As you <span className="inline-block">can</span>
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1 text-sm space-y-1">
              <h3 className="text-gray-400 font-medium">Say hello</h3>
              <p className="uppercase tracking-wider">hello@devlop.me.com</p>
              <p className="uppercase tracking-wider">mahbubul@me.com</p>

              <h3 className="pt-4 text-gray-400 font-medium">Call</h3>
              <p className="tracking-wider">+784549 4981 00</p>
              <p className="tracking-wider">+8845 0100 211</p>
            </div>
            <div className="flex-1 text-sm space-y-1">
              <h3 className="text-gray-400 font-medium">Menu</h3>
              <p className="tracking-wider">Home</p>
              <p className="tracking-wider">About</p>
              <p className="tracking-wider">Portfolio</p>
              <p className="tracking-wider">Blog</p>
            </div>
            <div className="flex-1 text-sm space-y-1">
              <h3 className="text-gray-400 font-medium">Social</h3>
              <p className="tracking-wider">Twitter</p>
              <p className="tracking-wider">Instagram</p>
              <p className="tracking-wider">Facebook</p>
              <p className="tracking-wider">Behance</p>
              <p className="tracking-wider">Dribbble</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 mt-12 gap-4">
        <h2 className="text-white font-bold text-xl">BESNIK</h2>
        <p>© devlop.me 2022</p>
        <p className="uppercase tracking-wider">Privacy – Terms</p>
      </div>
    </div>
  );
};

export default Footer;
