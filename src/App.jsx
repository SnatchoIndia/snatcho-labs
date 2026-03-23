import './App.css';
import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import TrustSection from './components/TrustSection';
import ServicePaths from './components/ServicePaths';
import FounderPricing from './components/FounderPricing';
import EnterprisePricing from './components/EnterprisePricing';
import WhySection from './components/WhySection';
import Process from './components/Process';
import WhoWeWorkWith from './components/WhoWeWorkWith';
import FAQ  from './components/FAQ';
import About from './components/About';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
    const [isConsultationFormOpen, setIsConsultationFormOpen] = useState(false);

    const handleBookConsultation = () => {
        setIsConsultationFormOpen(true);
        // Scroll to the founder program section
        const element = document.getElementById('founder-program');
        if (element) {
            setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
        }
    };

    return (
        <div className="App">
            <Navbar onBookConsultation={handleBookConsultation} />
            <Hero onBookConsultation={handleBookConsultation} />
            <TrustSection/>
            <Services />
            <ServicePaths />   
            <FounderPricing id="founder-program" onBookConsultation={handleBookConsultation}/> 
            <EnterprisePricing id="enterprise" onBookConsultation={handleBookConsultation}/>
            <WhySection />
            <Process />
            <WhoWeWorkWith />
            <FAQ />
            <About />
            <FinalCTA />
            <Footer />
        </div>
    );
}

export default App;
