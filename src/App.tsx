// import { useState } from 'react'  

import About from "./components/About";
import Business from "./components/Business";
import Choose from "./components/Choose";
import Download from "./components/Download";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Testimonial from "./components/Testimony";

function App() {

  return (
    <div className="">
      <Navbar />
      <Hero />
      <About />
      <Business />
      <Choose />
      <Download />
      <Testimonial />
      <Footer />
    </div>
  )
}

export default App
