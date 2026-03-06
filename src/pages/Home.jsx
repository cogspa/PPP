import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';

const Home = () => {
    return (
        <div className="page-container">
            <Navbar />
            <Hero />
            {/* Gallery/Shop sections will go here later */}
        </div>
    );
};

export default Home;
