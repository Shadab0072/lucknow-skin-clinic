import React from 'react'
import Navbar from '../Components/Navbar'
import HeroSection from '../Components/HeroSection'
import JobOpportunitiesSection from '../Components/JobOpportunitiesSection'
import ExpandWorkforceSection from '../Components/ExpandWorkforceSection'
import MiniNavbar from '../Components/MiniNavbar'
import FactorsSection from '../Components/FactorsSection'
import CardSliderSection from '../Components/CardSliderSection';
import AcneTreatmentSection from '../Components/AcneTreatmentSection';
import Footer from '../Components/Footer'

const Home = () => {
  return (
    <>
      <Navbar />
      <HeroSection />
      <MiniNavbar />
      <div id="skin-solutions">
        <CardSliderSection />
      </div>
      <div id="factors-affect-skin">
        <FactorsSection />
      </div>
      <div id="acne-treatment-options">
        <AcneTreatmentSection />
      </div>
      {/* <JobOpportunitiesSection />
      <ExpandWorkforceSection /> */}
      <Footer/>

    </>
  )
}

export default Home
