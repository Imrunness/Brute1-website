import React from 'react';
import { useAvatarStore } from '../../../store/avatarStore';
import '../../../styles/HairCustomizer.css';

function HairCustomizer({ currentHair, currentColor }) {
  const updateAvatar = useAvatarStore((state) => state.updateAvatar);

  const hairStyles = [
    { id: 'short-messy', name: 'Messy Short' },
    { id: 'long-straight', name: 'Long Straight' },
    { id: 'curly', name: 'Curly' },
    { id: 'spiky', name: 'Spiky' },
    { id: 'punk', name: 'Punk' },
    { id: 'wavy', name: 'Wavy' },
    { id: 'bald', name: 'Bald' },
    { id: 'braids', name: 'Braids' },
  ];

  const hairColors = [
    '#8B4513',
    '#000000',
    '#FFD700',
    '#FF1493',
    '#4B0082',
    '#FF6347',
    '#FFB6C1',
    '#2F4F4F',
  ];

  return (
    <div className="hair-customizer">
      <div className="subsection">
        <h4>Style</h4>
        <div className="hair-styles">
          {hairStyles.map((style) => (
            <button
              key={style.id}
              className={`hair-style-btn ${currentHair === style.id ? 'active' : ''}`}
              onClick={() => updateAvatar({ hair: style.id })}
              title={style.name}
            >
              {style.name}
            </button>
          ))}
        </div>
      </div>

      <div className="subsection">
        <h4>Color</h4>
        <div className="color-picker">
          {hairColors.map((color) => (
            <button
              key={color}
              className={`color-option ${currentColor === color ? 'active' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => updateAvatar({ hairColor: color })}
              title={color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default HairCustomizer;
