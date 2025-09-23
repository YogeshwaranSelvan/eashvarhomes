import React from 'react'
import { Link } from 'react-router-dom'
import project1 from '../assets/project1.jpg'
import project2 from '../assets/project2.jpg'
import project3 from '../assets/project3.jpg'
import project4 from '../assets/project4.jpg'
import project5 from '../assets/project5.jpg'
import project6 from '../assets/project6.jpg'
import project7 from '../assets/project7.jpg'
import project8 from '../assets/project8.jpg'

import { motion } from 'framer-motion'
import { slideUpVariants, zoomInVariants } from './animation'

const projects = [
  { id: 1, img: project1 },
  { id: 2, img: project2 },
  { id: 3, img: project3 },
  { id: 4, img: project4 },
  { id: 5, img: project5 },
  { id: 6, img: project6 },
  { id: 7, img: project7 },
  { id: 8, img: project8 },
]

const Portfolio = () => {
  return (
    <div id='projects' className='w-full'>
      {/* Section Heading */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={slideUpVariants}
        className='lg:w-[80%] w-[90%] m-auto py-[60px] flex flex-col justify-between items-center gap-[20px]'
      >
        <motion.h1 variants={slideUpVariants} className='text-yellow-500 text-2xl'>PORTFOLIO</motion.h1>
        <motion.h1 variants={slideUpVariants} className='text-white uppercase text-[40px] font-bold text-center'>OUR BEST PROJECTS</motion.h1>
        <motion.div variants={slideUpVariants} className='w-[120px] h-[6px] bg-yellow-500'></motion.div>
      </motion.div>  

      {/* Project Grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={zoomInVariants}
        className='w-full m-auto grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-4'
      >
        {projects.map((project) => (
          <div key={project.id} className='relative group h-[250px] w-full overflow-hidden'>
            <img src={project.img} alt={`Project ${project.id}`} className='h-full w-full object-cover' />
            {/* Overlay with button */}
            <div className='absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition'>
              <Link 
                to={`/project/${project.id}`} 
                className='bg-yellow-500 text-white px-4 py-2 rounded shadow-md'
              >
                View Project
              </Link>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default Portfolio
