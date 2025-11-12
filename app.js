import React, { useState } from 'react';
import Header from './components/Header';
import HomeContent from './pages/HomeContent';
import AboutUsContent from './pages/AboutUsContent';
import WhoWeAreContent from './pages/WhoWeAreContent';
import VisionValuesContent from './pages/VisionValuesContent';
import SectorsContent from './pages/SectorsContent';
import UrbanContent from './pages/UrbanContent';
import WaterContent from './pages/WaterContent';
import TransportationContent from './pages/TransportationContent';
import HospitalsContent from './pages/HospitalsContent';
import EarthWorkContent from './pages/EarthWorkContent';
import ContactUsContent from './pages/ContactUsContent';
import './App.css'; // Import the combined CSS file

// The main App component handles the view state (currentSection)
const App = () => {
  // Initialize with 'home' as per original JS showContent('home');
  const [currentSection, setCurrentSection] = useState('home'); 

  // Function to simulate the showContent JS function
  const showContent = (section) => {
    setCurrentSection(section);
    // Mimic implicit scroll-to-top on page change
    window.scrollTo(0, 0); 
  };

  const renderContent = () => {
    switch (currentSection) {
      case 'home':
        return <HomeContent showContent={showContent} />;
      case 'About Us':
        return <AboutUsContent showContent={showContent} />;
      case 'who':
        return <WhoWeAreContent />;
      case 'vision':
        return <VisionValuesContent />;
      case 'Sectors':
        return <SectorsContent showContent={showContent} />;
      case 'urban':
        return <UrbanContent />;
      case 'water':
        return <WaterContent />;
      case 'transportation':
        return <TransportationContent />;
      case 'hospitals':
        return <HospitalsContent />;
      case 'earth work':
        return <EarthWorkContent />;
      case 'contact':
        return <ContactUsContent />;
      default:
        return <HomeContent showContent={showContent} />; // Default to home
    }
  };

  return (
    <>
      {/* Assuming all image assets are in the public directory and can be accessed by filename */}
      <Header showContent={showContent} currentSection={currentSection} />
      
      {/* Apply padding to prevent content overlap with the fixed header (header height is 80px in rs_css.css) */}
      <main className="content-container" style={{ paddingTop: '80px' }}>
        <div id="aboutContent">
          {renderContent()}
        </div>
      </main>
    </>
  );
};

export default App;