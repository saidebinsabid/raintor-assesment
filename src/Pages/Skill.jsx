import React from 'react';
import { MdOutlineArrowCircleDown } from "react-icons/md";
import { MdOutlineArrowCircleRight } from "react-icons/md";
import { MdOutlineArrowCircleLeft } from "react-icons/md";
import SkillCard from '../Components/SkillCard';
const Skill = () => {
    return (
       
         <div className='w-11/12 mx-auto bg-black text-white rounded-2xl py-16 px-4 lg:px-8'>
            <div className='flex'>
               <MdOutlineArrowCircleDown className='my-auto text-white'  size={35}/>
               <div className='border-2 border-white px-3 py-1 rounded-full'>
                <h1>Why Choose me</h1>
               </div>
            </div>

            <div className='flex flex-wrap justify-between pt-8'>
                <h1 className='text-3xl lg:text-7xl tracking-wider'>My Extensive <br /> List of Skills</h1>
                <div className='my-auto space-y-4'>
                    <p><span className='lg:block lg:text-right'>Building the worlds best marketing Your</span> trusted partner for strategy, design, and dev.</p>
                <hr className='border border-gray-500'/>
                </div>
            </div>
            <div className='flex gap-2 justify-end'>
                    <MdOutlineArrowCircleRight size={60}/>
                    <MdOutlineArrowCircleLeft size={60}/>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 pt-8'>
                    <SkillCard></SkillCard>
                </div>


        </div>
    );
};

export default Skill;