import './App.css';
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import ScrollToTop from './components/ScrollToTop';
import ScrollToTopButton from './components/ScrollToTopButton';
import TypeformModal from './components/TypeformModal';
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
import PrivacyPolicy from './PrivacyPolicy/PrivacyPolicy';
import TermsAndConditions from './TermsAndConditions/TermsAndConditions';

function App() {
    const [isTypeformOpen, setIsTypeformOpen] = useState(false);

    const handleBookConsultation = () => {
        setIsTypeformOpen(true);
    };

    const handleCloseTypeform = () => {
        setIsTypeformOpen(false);
    };

    return (
        <Router>
            <ScrollToTop />
            <TypeformModal 
                isOpen={isTypeformOpen} 
                onClose={handleCloseTypeform} 
                formId={import.meta.env.VITE_FORM_URL}
            />
            <ScrollToTopButton />
            <ErrorBoundary>
                <Routes>
                    <Route path="/" element={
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
                    } />
                    <Route path="/privacy" element={
                        <div className="App">
                            <Navbar onBookConsultation={handleBookConsultation} />
                            <PrivacyPolicy />
                            <Footer />
                        </div>
                    } />
                    <Route path="/terms" element={
                        <div className="App">
                            <Navbar onBookConsultation={handleBookConsultation} />
                            <TermsAndConditions />
                            <Footer />
                        </div>
                    } />
                </Routes>
            </ErrorBoundary>
        </Router>
    );
}

export default App;
