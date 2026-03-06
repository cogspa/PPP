import React from 'react';
import Navbar from '../components/Navbar';
import GalleryGrid from '../components/GalleryGrid';

const Gallery = () => {
    return (
        <div className="page-container">
            <Navbar />
            <div style={{ paddingTop: '8rem', paddingBottom: '4rem', paddingLeft: '5rem', paddingRight: '5rem', width: '100vw' }}>
                <GalleryGrid />
            </div>
        </div>
    );
};

export default Gallery;
