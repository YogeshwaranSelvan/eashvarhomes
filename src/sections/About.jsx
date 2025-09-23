import React from 'react'
import { motion } from 'framer-motion'
import { slideUpVariants, zoomInVariants } from './animation'
import { Link } from "react-router-dom";


const About = () => {
  return (
    <div className='lg:w-[80%] w-[90%] m-auto py-[60px] flex lg:flex-row flex-col justify-between items-start gap-[50px]' id='about'>
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={slideUpVariants}
        className='lg:w-[60%] w-full flex flex-col justify-center items-start gap-6'
      >
        <motion.h1
          variants={slideUpVariants} className='text-yellow-500 text-2xl'
        >WELCOME TO
        </motion.h1>
        <motion.h1
          variants={slideUpVariants}
          className='text-white uppercase text-[40px] font-bold'
        >Eashvar Homes
        </motion.h1>
        <div className='w-[120px] h-[6px] bg-yellow-500'></div>
        <p className='text-3xl italic text-gray-50 mt-[60px]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur, enim!</p>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={slideUpVariants}
        className='lg:w-[40%] w-full flex flex-col justify-center items-start gap-6'
      >
        <p className='text-white text-lg text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat exercitationem 
          earum accusamus soluta. Sapiente facilis quidem quo consequuntur illo aspernatur molestias impedit dignissimos, dolorum harum 
          eum inventore cum accusantium quisquam praesentium pariatur! Laborum dicta, nam dolorum ea sint doloremque odit expedita aspernatur
          quibusdam iusto perferendis obcaecati fugit ratione ipsam voluptates sed harum sapiente animi laboriosam tempora! Facilis quo deleniti
          cumque similique debitis iure repellendus, alias, possimus delectus ducimus tempore quam praesentium ipsa quibusdam necessitatibus, 
          autem accusantium assumenda! Optio obcaecati sapiente odit veniam placeat accusamus distinctio laborum aut expedita pariatur consequatur
         laboriosam consectetur veritatis eligendi minima, harum repellendus blanditiis minus? Eveniet.
        </p>
        <motion.button
          variants={zoomInVariants}
          className='bg-yellow-500 hover:bg-white hover:text-black px-10 py-3 rounded-lg text-black font-bold'
        >
          <Link to="/about">READ MORE</Link>
        </motion.button>
      </motion.div>
    </div>
  )
}

export default About