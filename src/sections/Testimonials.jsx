import React from 'react'
import { motion } from 'framer-motion'
import { slideUpVariants, zoomInVariants } from './animation'

// Swiper core + modules
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'

// Swiper CSS
import 'swiper/css'
import 'swiper/css/pagination'

import { Quote } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Emily Johnson',
      text: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Culpa dolor, voluptatibus quos ipsam et est!',
    },
    {
      id: 2,
      name: 'Michael Chen',
      text: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Culpa dolor, voluptatibus quos ipsam et est!',
    },
    {
      id: 3,
      name: 'Sarah Thompson',
      text: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Culpa dolor, voluptatibus quos ipsam et est!',
    },
    {
      id: 4,
      name: 'David Rodriguez',
      text: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Culpa dolor, voluptatibus quos ipsam et est!',
    },
    {
      id: 5,
      name: 'Lisa Patel',
      text: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Culpa dolor, voluptatibus quos ipsam et est!',
    },
  ]

  return (
    <div id="clients" className="w-full">
      <motion.div
        initial="hidden"
        whileInView="visible"
        variants={slideUpVariants}
        className="lg:w-[80%] w-[90%] m-auto py-[60px] flex flex-col justify-between items-center gap-[20px]"
      >
        <motion.h1 variants={slideUpVariants} className="text-yellow-500 text-2xl">
          TESTIMONIALS
        </motion.h1>
        <motion.h1
          variants={slideUpVariants}
          className="text-white uppercase text-[40px] font-bold text-center"
        >
          WHAT OUR CLIENT SAY ABOUT US
        </motion.h1>
        <motion.div
          variants={slideUpVariants}
          className="w-[120px] h-[6px] bg-yellow-500"
        ></motion.div>

        {/* ✅ Swiper goes here (no grid wrapper) */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={zoomInVariants}
          className="w-full mt-[30px]"
        >
          <Swiper
            style={{
              "--swiper-pagination-color": "#FFD700", // active bullet = yellow
              "--swiper-pagination-bullet-inactive-color": "#FFFFFF", // inactive bullets = white
              "--swiper-pagination-bullet-inactive-opacity": "1",
              "--swiper-pagination-bullet-size": "12px",
              "--swiper-pagination-bullet-horizontal-gap": "8px",
            }}
            modules={[Pagination, Autoplay]}
            loop={true}
            speed={600}
            autoplay={{ delay: 5000 }}
            slidesPerView={3}
            spaceBetween={30}
            breakpoints={{
              320: { slidesPerView: 1 },
              480: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            pagination={{ 
              
              clickable: true,
             }}
            className="mySwiper"
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="border border-gray-300 shadow-md shadow-yellow-500 rounded-lg flex flex-col p-6 bg-white min-h-[220px]">
                  <p className="py-3 text-gray-700">{item.text}</p>
                  <div className="flex justify-between items-center mt-auto">
                    <div>
                      <h3 className="font-semibold text-yellow-500 text-lg">
                        {item.name}
                      </h3>
                      <p className="text-sm mt-1 text-gray-500">
                        CEO, Webelite Builders
                      </p>
                    </div>
                    <Quote className="text-yellow-400" />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="swiper-pagination mt-6 flex justify-center"></div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Testimonials
