import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/auth/LoginPage';
import ProfileSetupPage from './pages/auth/ProfileSetupPage';
import GalleryPage from './pages/gallery/GalleryPage';
import AvatarEditorPage from './pages/avatar/AvatarEditorPage';
import { useAuthStore } from './store/authStore';
import './styles/App.css';

function App() {
  const { isAuthenticated, profileComplete } = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/profile-setup"
          element={isAuthenticated && !profileComplete ? <ProfileSetupPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/gallery"
          element={isAuthenticated && profileComplete ? <GalleryPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/avatar-editor"
          element={isAuthenticated && profileComplete ? <AvatarEditorPage /> : <Navigate to="/login" />}
        />
        <Route path="/" element={<Navigate to={isAuthenticated ? profileComplete ? "/gallery" : "/profile-setup" : "/login"} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
