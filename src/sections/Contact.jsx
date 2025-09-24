import React, { useState } from 'react'
import { Toaster, toast } from 'react-hot-toast'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { slideUpVariants, zoomInVariants } from './animation'
import whatsapp from '../assets/whatsapp.png'
import instagram from '../assets/instagram.png'
import linkedin from '../assets/linkedin.png'
import facebook from '../assets/facebook.png'
import youtube from '../assets/youtube.png'

const Contact = () => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const templateParams = {
      name: name,
      email: email,
      message: message
    };

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then((response) => {
        console.log("Email sent successfully!", response);
        toast.success('Email sent successfully!', { duration: 4000 });
        setName('');
        setEmail('');
        setMessage('');
      })
      .catch((error) =>{
        console.error("Error sending email!", error);
        toast.error('Failed to send message. Please try again.', { duration: 4000 });
      })
  }

  return (
    <div id='contact' className='bg-white w-full'>
      <div className='lg:w-[80%] w-[90%] m-auto py-[60px] flex lg:flex-row flex-col justify-between items-start gap-[50px]' id='about'>
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={slideUpVariants}
            className='lg:w-[60%] w-full flex flex-col justify-center items-start gap-6'
          >
            <motion.h1
              variants={slideUpVariants} className='text-yellow-500 text-2xl'
            >
              CONTACT US
            </motion.h1>
            <motion.h1
              variants={slideUpVariants}
              className='text-black uppercase text-[40px] font-bold'
            >
              REACH US FOR ANY QUERY
            </motion.h1>
            <div className='w-[120px] h-[6px] bg-yellow-500'></div>
            <div className='flex space-x-4'>

                <a href="" target='blank' className='text-foreground/60 hover:text-foreground/80'>
                <img src={whatsapp} alt="" className='h-6 w-6'/></a>
                
                <a href="https://www.linkedin.com/in/yogeshwaran-selvan-b736921bb" target='blank' className='text-foreground/60 hover:text-foreground/80'>
                <img src={linkedin} alt="" className='h-6 w-6'/></a>

                <a href="https://www.instagram.com/eashvar_homes/" target='blank' className='text-foreground/60 hover:text-foreground/80'>
                <img src={instagram} alt="" className='h-6 w-6'/></a>

                <a href="" target='blank' className='text-foreground/60 hover:text-foreground/80'>
                <img src={facebook} alt="" className='h-6 w-6'/></a>

                <a href="" target='blank' className='text-foreground/60 hover:text-foreground/80'>
                <img src={youtube} alt="" className='h-6 w-6'/></a>

              </div>
            <p className='text-3xl italic text-gray-600 mt-[60px]'>14/33, Kadai veedhi, Olappalayam, Kangayam, Tiruppur(DT)-638701.</p>
          </motion.div>
    
          <motion.div
            initial="hidden"
            whileInView="visible"
            variants={slideUpVariants}
            className='lg:w-[40%] w-full flex flex-col justify-center items-start gap-6'
          >
            <motion.form
              onSubmit={handleSubmit}
              initial="hidden"
              whileInView="visible"
              variants={zoomInVariants}
              className='flex flex-col justify-center items-start gap-4 w-full'
            >
              <input 
                type="text" 
                placeholder='Enter Fullname' 
                className='px-6 py-3 border-[2px] border-black text-black rounded-lg w-full'
                value={name}
                id='name'
                onChange={(e) => setName(e.target.value)} 
              />

              <input 
                type="email" 
                placeholder='Enter Email' 
                className='px-6 py-3 border-[2px] border-black text-black rounded-lg w-full'
                id='email' 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input 
                type="tel" 
                placeholder='Enter Mobile Number' 
                className='px-6 py-3 border-[2px] border-black text-black rounded-lg w-full' 
              />
              <textarea 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder='Enter your message' 
                id="message" 
                rows="4"
                className='px-6 py-3 border-[2px] border-black text-black rounded-lg w-full'
              ></textarea>
              <motion.button
                variants={zoomInVariants}
                className='bg-yellow-500 hover:text-white px-10 py-4 text-black font-bold rounded-lg w-full'
              >SUBMIT</motion.button>
            </motion.form>
          </motion.div>
        </div>
        <Toaster position="top-center" reverseOrder={false} />
    </div>
    
  )
}

export default Contact