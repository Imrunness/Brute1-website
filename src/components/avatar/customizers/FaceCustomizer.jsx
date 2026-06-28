import React from 'react';
import { useAvatarStore } from '../../../store/avatarStore';
import '../../../styles/FaceCustomizer.css';

function FaceCustomizer({ currentFace, currentEyes, currentEyeColor, currentMouth }) {
  const updateAvatar = useAvatarStore((state) => state.updateAvatar);

  const faceExpressions = [
    { id: 'neutral', name: '😐 Neutral' },
    { id: 'happy', name: '😊 Happy' },
    { id: 'cool', name: '😎 Cool' },
    { id: 'goofy', name: '🤪 Goofy' },
    { id: 'mischievous', name: '😈 Mischievous' },
    { id: 'confused', name: '😕 Confused' },
  ];

  const eyeStyles = [
    { id: 'round', name: 'Round' },
    { id: 'almond', name: 'Almond' },
    { id: 'cat', name: 'Cat' },
    { id: 'anime', name: 'Anime' },
    { id: 'sleepy', name: 'Sleepy' },
  ];

  const mouthStyles = [
    { id: 'smile', name: 'Smile' },
    { id: 'big-smile', name: 'Big Smile' },
    { id: 'open', name: 'Open' },
    { id: 'open-happy', name: 'Open Happy' },
    { id: 'duck', name: 'Duck' },
    { id: 'smirk', name: 'Smirk' },
    { id: 'tongue-out', name: 'Tongue Out' },
  ];

  const eyeColors = ['#2C3E50', '#8B4513', '#228B22', '#DC143C', '#FFD700', '#9932CC'];

  return (
    <div className="face-customizer">
      <div className="subsection">
        <h4>Expression</h4>
        <div className="expressions">
          {faceExpressions.map((expr) => (
            <button
              key={expr.id}
              className={`expression-btn ${currentFace === expr.id ? 'active' : ''}`}
              onClick={() => updateAvatar({ face: expr.id })}
            >
              {expr.name}
            </button>
          ))}
        </div>
      </div>

      <div className="subsection">
        <h4>Eyes</h4>
        <div className="eyes-options">
          {eyeStyles.map((eye) => (
            <button
              key={eye.id}
              className={`eye-style-btn ${currentEyes === eye.id ? 'active' : ''}`}
              onClick={() => updateAvatar({ eyes: eye.id })}
            >
              {eye.name}
            </button>
          ))}
        </div>
        <div className="color-picker">
          {eyeColors.map((color) => (
            <button
              key={color}
              className={`color-option ${currentEyeColor === color ? 'active' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => updateAvatar({ eyeColor: color })}
            />
          ))}
        </div>
      </div>

      <div className="subsection">
        <h4>Mouth</h4>
        <div className="mouth-options">
          {mouthStyles.map((mouth) => (
            <button
              key={mouth.id}
              className={`mouth-btn ${currentMouth === mouth.id ? 'active' : ''}`}
              onClick={() => updateAvatar({ mouth: mouth.id })}
            >
              {mouth.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FaceCustomizer;
