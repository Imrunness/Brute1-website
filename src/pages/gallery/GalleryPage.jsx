import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGalleryStore } from '../../store/galleryStore';
import { useAuthStore } from '../../store/authStore';
import GalleryUploader from '../../components/gallery/GalleryUploader';
import BannerSlider from '../../components/gallery/BannerSlider';
import '../../styles/GalleryPage.css';

function GalleryPage() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const banners = useGalleryStore((state) => state.banners);
  const [permissionGranted, setPermissionGranted] = useState(false);

  const handleRequestPermission = async () => {
    try {
      if ('permissions' in navigator) {
        const result = await navigator.permissions.query({ name: 'read' });
        setPermissionGranted(true);
      } else {
        setPermissionGranted(true);
      }
    } catch (error) {
      console.error('Permission request failed:', error);
    }
  };

  const handleContinueToAvatar = () => {
    if (banners.length >= 1) {
      navigate('/avatar-editor');
    }
  };

  return (
    <div className="gallery-page">
      <header className="gallery-header">
        <h1>Gallery Setup</h1>
        <p>Welcome, {user?.username}!</p>
      </header>

      <div className="gallery-container">
        <div className="gallery-section">
          <h2>Your Banner Photos</h2>
          <p className="section-subtitle">Add 1-3 photos for your profile banner (like Twitter banners)</p>

          {!permissionGranted ? (
            <div className="permission-card">
              <h3>Grant Gallery Access</h3>
              <p>We need permission to access your photo gallery</p>
              <button className="permission-button" onClick={handleRequestPermission}>
                📁 Grant Access to Gallery
              </button>
            </div>
          ) : (
            <GalleryUploader />
          )}

          {banners.length > 0 && (
            <div className="banners-preview">
              <h3>Preview ({banners.length}/3)</h3>
              <BannerSlider banners={banners} />
            </div>
          )}
        </div>
      </div>

      <div className="gallery-footer">
        <button
          className="continue-button"
          onClick={handleContinueToAvatar}
          disabled={banners.length === 0}
        >
          Continue to Avatar Creator →
        </button>
      </div>
    </div>
  );
}

export default GalleryPage;
