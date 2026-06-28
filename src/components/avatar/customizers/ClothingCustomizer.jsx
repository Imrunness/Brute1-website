import React from 'react';
import { useAvatarStore } from '../../../store/avatarStore';
import '../../../styles/ClothingCustomizer.css';

function ClothingCustomizer({ currentClothing, currentColor }) {
  const updateAvatar = useAvatarStore((state) => state.updateAvatar);

  const clothingOptions = [
    { id: 'hoodie', name: '🧥 Hoodie' },
    { id: 't-shirt', name: '👕 T-Shirt' },
    { id: 'tank-top', name: '🏃 Tank Top' },
    { id: 'jacket', name: '🧥 Jacket' },
    { id: 'sweater', name: '🧶 Sweater' },
    { id: 'dress', name: '👗 Dress' },
    { id: 'suit', name: '🎩 Suit' },
  ];

  const clothingColors = [
    '#FF6B6B',
    '#4ECDC4',
    '#45B7D1',
    '#FFA07A',
    '#98D8C8',
    '#000000',
    '#FFFFFF',
    '#9B59B6',
  ];

  return (
    <div className="clothing-customizer">
      <div className="subsection">
        <h4>Type</h4>
        <div className="clothing-types">
          {clothingOptions.map((clothing) => (
            <button
              key={clothing.id}
              className={`clothing-btn ${currentClothing === clothing.id ? 'active' : ''}`}
              onClick={() => updateAvatar({ clothing: clothing.id })}
            >
              {clothing.name}
            </button>
          ))}
        </div>
      </div>

      <div className="subsection">
        <h4>Color</h4>
        <div className="color-picker">
          {clothingColors.map((color) => (
            <button
              key={color}
              className={`color-option ${currentColor === color ? 'active' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => updateAvatar({ clothingColor: color })}
              title={color}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ClothingCustomizer;
