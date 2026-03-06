import React from 'react';
import useGallery from '../hooks/useGallery';

const DUMMY_ITEMS = [
    { id: 1, title: 'Abstract Void 01', price: '$120' },
    { id: 2, title: 'Pink Noise Collection', price: '$250' },
    { id: 3, title: 'Avant-Garde Sculpture', price: '$850' },
    { id: 4, title: 'Minimalist Frame', price: '$95' },
];

const GalleryGrid = () => {
    const { docs, loading } = useGallery('products');

    const items = docs.length > 0 ? docs : DUMMY_ITEMS;

    return (
        <div className="gallery-container">
            <h2 className="gallery-header">The Collection</h2>
            <div className="gallery-grid">
                {items.map(item => (
                    <div key={item.id} className="gallery-item">
                        <div className="gallery-image-placeholder"></div>
                        <div className="gallery-item-details">
                            <h3>{item.title}</h3>
                            <p>{item.price}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default GalleryGrid;
