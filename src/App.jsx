import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Header from './sections/Header'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Portfolio from './sections/Portfolio'
import Working from './sections/Working'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import ProjectDetails from './sections/ProjectDetails'
import AboutPage from "./sections/AboutPage";

const App = () => {
  return (
    <Routes>
      {/* Home Page */}
      <Route path="/" element={
        <>
          <Header />
          <Hero />
          <About />
          
          <Services />
          <Portfolio />
          <Working />
          <Testimonials />
          <Contact />
          <Footer />
        </>
      } />

      {/* Project Details Page */}
      <Route path="/about" element={<AboutPage />} />
      <Route path="/project/:id" element={<ProjectDetails />} />
    </Routes>
  )
}

export default App
