import { useEffect, useState } from 'react';
import './Background.css';

const images = [
    "IMG_20260206_222224.jpg",
    "IMG_20260206_222233.jpg",
    "IMG_20260206_222243.jpg",
    "IMG_20260206_222253.jpg",
    "IMG_20260206_222310.jpg",
    "IMG_20260206_222318.jpg",
    "IMG_20260206_222333.jpg",
    "IMG_20260206_222343.jpg",
    "IMG_20260206_222530.jpg",
    "IMG_20260206_222652.jpg",
    "IMG_20260206_222701.jpg",
    "IMG_20260206_222710.jpg",
    "IMG_20260206_222719.jpg",
    "IMG_20260206_222728.jpg",
    "IMG_20260206_222736.jpg",
    "IMG_20260206_222746.jpg",
    "IMG_20260206_222755.jpg",
    "IMG_20260206_222803.jpg",
    "IMG_20260206_222812.jpg",
    "IMG_20260206_222820.jpg"
];

// Fisher-Yates shuffle algorithm
const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
};

export default function Background() {
    // Create multiple shuffled copies to ensure variety
    const shuffledImages = [
        ...shuffleArray(images),
        ...shuffleArray(images),
        ...shuffleArray(images)
    ];

    return (
        <div className="background-container">
            <div className="masonry-grid">
                {shuffledImages.map((img, index) => (
                    <div className="grid-item" key={index}>
                        <img src={`/D/${img}`} alt="memory" loading="lazy" />
                    </div>
                ))}
            </div>
            <div className="overlay"></div>
        </div>
    );
}
