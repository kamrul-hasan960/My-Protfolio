import React from "react";
import {motion } from "framer-motion";
import {assets} from "../asstets/asstets";

const Hero = () => {
  return (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        id='home'
        className='min-h-screen flex items-center pt-32 pb-16 bg-gradient-to-r from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]'
      >
        <div className='container mx-auto px-6 flex flex-col md:flex-row items-center justify-between'>
            <div className='md:w-1/2 mb-10 md:mb-0'>
                <h1 className='text-4xl md:text-5xl font-bold mb-6 text-white'>
                    Hi, I'm <span className='text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600'>Kamrul Hasan Siyam</span>
                </h1>
                <h2 className='text-2xl md:text-4xl font-semibold mb-6 text-white typewriter'>
                    Computer Science & Engineering Student
                </h2>
                <p className='text-lg text-gray-300 mb-8'>
                    Dedicated CSE student with a passion for full-stack web development.
                    Building real-world projects while continuously improving my problem-solving skills.
                </p>
                <div className='flex space-x-4'>
                    <a href="#projects" className='px-6 py-3 bg-[#8b5cf6] rounded-lg font-medium hover:bg-[#7c3aed] transition duration-300'>
                        View Work
                    </a>
                    <a href="#contact" className='px-6 py-3 border border-[#8b5cf6] rounded-lg font-medium hover:bg-[#8b5cf6] transition duration-300 decoration-purple-300'>
                        Contact Me
                    </a>
                </div>
            </div>
            {/*image part */}
            <div className='md:w-1/2 flex justify-center md:justify-end md:pl-12'>
                <div className='relative w-72 h-72 md:w-96 md:h-96'>
                    <div className='absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-600 blur-lg opacity-70 animate-pulse'></div>
                    <motion.img
                        src={assets.profileImg}
                        alt='Profile'
                        className='absolute inset-3 w-[calc(100%-1.5rem)] h-[calc(100%-1.5rem)] object-cover rounded-full'
                    />
                   
                </div>
            </div>

        </div>

      </motion.div>
      

  );
};

export default Hero;

//54 minute
