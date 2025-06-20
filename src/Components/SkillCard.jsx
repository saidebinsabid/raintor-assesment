import React from "react";
import { motion } from "motion/react";
import reactIcon from "../assets/reactIcon.png";

const SkillCard = () => {
  const cards = [
    { title: "HTML & CSS", icon: reactIcon },
    { title: "Javascript", icon: reactIcon },
    { title: "Webflow", icon: reactIcon },
  ];

  return (
    <>
      {cards.map((card, index) => (
        <motion.div
          key={index}
          whileHover={{ rotate: 5 }} // rotate clockwise on hover
          transition={{ type: "spring", stiffness: 300 }}
          className="bg-gray-950 rounded-2xl px-8 py-8 space-y-4 cursor-pointer"
        >
          <img src={card.icon} alt="icon" />
          <h1 className="text-2xl">{card.title}</h1>
          <p className="text-base text-gray-500">
            Duis aute irure dolor in <br />
            reprehenderit in voluptate. Ut <br />
            enim ad minim veniam, quis
          </p>
        </motion.div>
      ))}
    </>
  );
};

export default SkillCard;
