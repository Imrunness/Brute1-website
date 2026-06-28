import React from 'react';
import { useAvatarStore } from '../../../store/avatarStore';
import '../../../styles/AccessoriesCustomizer.css';

function AccessoriesCustomizer({ currentAccessories }) {
  const addAccessory = useAvatarStore((state) => state.addAccessory);
  const removeAccessory = useAvatarStore((state) => state.removeAccessory);

  const availableAccessories = [
    { id: 'glasses', name: '👓 Glasses' },
    { id: 'sunglasses', name: '😎 Sunglasses' },
    { id: 'hat', name: '🎩 Hat' },
    { id: 'beanie', name: '🧢 Beanie' },
    { id: 'crown', name: '👑 Crown' },
    { id: 'headphones', name: '🎧 Headphones' },
    { id: 'scarf', name: '🧣 Scarf' },
    { id: 'bowtie', name: '🎀 Bow Tie' },
    { id: 'necklace', name: '📿 Necklace' },
    { id: 'rings', name: '💍 Rings' },
    { id: 'bracelets', name: '⌚ Bracelets' },
    { id: 'earrings', name: '💎 Earrings' },
  ];

  const handleToggleAccessory = (accessory) => {
    const isSelected = currentAccessories.some((acc) => acc.id === accessory.id);
    
    if (isSelected) {
      removeAccessory(currentAccessories.findIndex((acc) => acc.id === accessory.id));
    } else {
      addAccessory(accessory);
    }
  };

  return (
    <div className="accessories-customizer">
      <div className="accessories-grid">
        {availableAccessories.map((accessory) => {
          const isSelected = currentAccessories.some((acc) => acc.id === accessory.id);
          return (
            <button
              key={accessory.id}
              className={`accessory-btn ${isSelected ? 'active' : ''}`}
              onClick={() => handleToggleAccessory(accessory)}
              title={accessory.name}
            >
              {accessory.name}
            </button>
          );
        })}
      </div>
      {currentAccessories.length > 0 && (
        <p className="accessories-count">Selected: {currentAccessories.length} accessories</p>
      )}
    </div>
  );
}

export default AccessoriesCustomizer;
