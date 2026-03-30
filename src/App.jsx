
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from "./components/Navbar"
import Hero from "./components/hero"
import About from "./components/About"
import Services from "./components/Services"
import Portfolio from "./components/Portfolio"
import Contact from "./components/Contact"
import Pages from "./components/Pages"
import InteriorDesign from "./Pages/InteriorDesign";
import Architecture from "./Pages/Architecture";
import Consulting from "./Pages/Consulting";
import Residential from "./pages/Residential";
import Commercial from "./pages/Commercial";
import Team from "./Pages/Team";
import FAQ from "./Pages/FAQ";
import Footer from "./components/Footer"
import Home  from "./components/Home"
import FreeConsultation from './Pages/FreeConsultation'
import Project from './Pages/Project'
import Allwork from './Pages/Allwork'
import "./App.css"

export default function App() {
  return (
    <div className="app-root">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/interior" element={<InteriorDesign />} />
        <Route path="/services/architecture" element={<Architecture />} />
        <Route path="/services/consulting" element={<Consulting />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/residential" element={<Residential />} />
        <Route path="/portfolio/commercial" element={<Commercial />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pages" element={<Pages />} />
        <Route path="/pages/team" element={<Team />} />
        <Route path="/pages/FAQ" element={<FAQ />} />
        <Route path="/free-consultation" element={<FreeConsultation />}/>
        <Route path="/Project" element={<Project />}/>
        <Route path="/Allwork" element={<Allwork />} />
      </Routes>
      <Footer />
    </div>
  )
}