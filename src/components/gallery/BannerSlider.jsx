import React, { useState } from 'react';
import { useGalleryStore } from '../../store/galleryStore';
import '../../styles/BannerSlider.css';

function BannerSlider({ banners }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const removeBanner = useGalleryStore((state) => state.removeBanner);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  };

  const handleRemove = (index) => {
    removeBanner(index);
    if (currentIndex >= banners.length - 1) {
      setCurrentIndex(Math.max(0, currentIndex - 1));
    }
  };

  if (banners.length === 0) return null;

  const currentBanner = banners[currentIndex];

  return (
    <div className="banner-slider">
      <div className="slider-container">
        <button className="slider-button prev" onClick={goToPrevious}>❮</button>
        
        <div className="banner-image-wrapper">
          <img
            src={currentBanner.src}
            alt={currentBanner.name}
            className="banner-image"
          />
          <button
            className="remove-banner-button"
            onClick={() => handleRemove(currentIndex)}
            title="Remove this banner"
          >
            ✕
          </button>
        </div>
        
        <button className="slider-button next" onClick={goToNext}>❯</button>
      </div>
      
      <div className="slider-dots">
        {banners.map((_, index) => (
          <div
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
      
      <p className="slider-counter">{currentIndex + 1} of {banners.length}</p>
    </div>
  );
}

export default BannerSlider;
