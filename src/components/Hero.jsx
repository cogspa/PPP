import React from 'react';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero-image-container">
                {/* Placeholder image, will be replaced by generated asset */}
                <img
                    src="https://images.unsplash.com/photo-1549435649-01ef9483dc87?q=80&w=2072&auto=format&fit=crop"
                    alt="Avant-garde minimalist pink fashion"
                    className="hero-image"
                />
                <div className="hero-overlay"></div>
            </div>

            <div className="hero-content">
                <h1 className="hero-title">
                    <span>Purify.</span>
                    <br />
                    <span className="indent">Provoke.</span>
                    <br />
                    <span>Prevail.</span>
                </h1>
                <p className="hero-subtitle">The new standard in minimalist avant-garde aesthetics.</p>
                <button className="hero-cta">Explore the Collection</button>
            </div>
        </section>
    );
};

export default Hero;
