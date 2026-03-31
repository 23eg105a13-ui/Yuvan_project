import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Pricing from '../components/Pricing';
import DemoModal from '../components/DemoModal';
import Footer from '../components/Footer';

const LandingPage = ({ onStart, onSignIn }) => {
    const [showDemo, setShowDemo] = useState(false);

    return (
        <div className="min-h-screen bg-white">
            <Navbar onStart={onStart} onSignIn={onSignIn} />
            <main>
                <Hero onStart={onStart} onShowDemo={() => setShowDemo(true)} />
                <Features />
                <Pricing onStart={onStart} />
            </main>
            <Footer />
            <DemoModal open={showDemo} onClose={() => setShowDemo(false)} onStart={onStart} />
        </div>
    );
};

export default LandingPage;
