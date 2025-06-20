import React from "react";
import { motion } from "motion/react";
import { IoIosArrowRoundForward } from "react-icons/io";

const steps = [
  {
    stepTitle: "Discovery",
    tagBg: "#C5FFEE",
    description: `We start every new client interaction with an in-depth discovery call where we get to know each other, discuss your current and future objectives, and recommend the best course of action.`,
  },

  {
    stepTitle: "Strategy",
    tagBg: "#C5FFEE",
    description: `Every end-to-end project of ours begins with a tEspoke pre-build strateu. From brand ID consultation to in-depth ccxle reviews we're here to set the stage for success.`,
  },
  {
    stepTitle: "Design",
    tagBg: "#C5FFEE",
    description: `After we have a comprehensive understanding of your brand, we'll be ready to move onto design. Each page or will be designed, reviewed, and given your stamp of approval.`,
  },
  {
    stepTitle: "Build",
    tagBg: "#C5FFEE",
    description: `Whether we've just finished designing your new site or you're handing off finished designs for us to develop in Webflow, we're here to apply our trusted development process to your project.`,
  },
];

const WorkProcessCard = () => {
  return (
    <>
      {steps.map((step, idx) => (
        <motion.div
          key={idx}
          whileHover={{ rotate: 5, backgroundColor: "#C5FF41" }}
          transition={{ type: "spring", stiffness: 300 }}
          className="group bg-gray-950 rounded-2xl px-8 py-8 space-y-4 cursor-pointer transition-colors duration-300"
        >
          <div className="flex justify-between items-center">
            <div
              className={`rounded-full px-6 py-1 transition-colors duration-300 
    ${step.tagBg === "#C5FFEE" ? "bg-[#C5FFEE]" : ""}
    group-hover:bg-black group-hover:text-white`}
            >
              <h2 className="font-medium text-black group-hover:text-white">
                {step.stepTitle}
              </h2>
            </div>

            <div className="flex items-center gap-1 transition-colors duration-300 group-hover:text-black">
              <IoIosArrowRoundForward size={26} />
              <span className="border-b-2 border-current">Read More</span>
            </div>
          </div>

          <p className="text-gray-300 whitespace-pre-line lg:w-3/5 transition-colors duration-300 group-hover:text-black">
            {step.description}
          </p>
        </motion.div>
      ))}
    </>
  );
};

export default WorkProcessCard;
