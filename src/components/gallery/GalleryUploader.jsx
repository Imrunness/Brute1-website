import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useGalleryStore } from '../../store/galleryStore';
import '../../styles/GalleryUploader.css';

function GalleryUploader() {
  const banners = useGalleryStore((state) => state.banners);
  const addBanner = useGalleryStore((state) => state.addBanner);

  const onDrop = useCallback((acceptedFiles) => {
    if (banners.length >= 3) {
      alert('You can only upload up to 3 banner images');
      return;
    }

    acceptedFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        addBanner({
          id: Date.now(),
          src: e.target.result,
          name: file.name,
        });
      };
      reader.readAsDataURL(file);
    });
  }, [banners.length, addBanner]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'],
    },
    maxSize: 5000000,
  });

  return (
    <div {...getRootProps()} className={`dropzone ${isDragActive ? 'active' : ''}`}>
      <input {...getInputProps()} />
      {isDragActive ? (
        <div className="dropzone-content">
          <p className="dropzone-icon">📸</p>
          <p className="dropzone-text">Drop your images here...</p>
        </div>
      ) : (
        <div className="dropzone-content">
          <p className="dropzone-icon">📁</p>
          <p className="dropzone-text">Drag and drop images here or click to select</p>
          <p className="dropzone-hint">Supported formats: JPG, PNG, GIF, WebP (Max 5MB)</p>
        </div>
      )}
    </div>
  );
}

export default GalleryUploader;
