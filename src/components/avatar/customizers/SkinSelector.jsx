import React from 'react';
import { useAvatarStore } from '../../../store/avatarStore';
import '../../../styles/SkinSelector.css';

function SkinSelector({ currentSkin }) {
  const updateAvatar = useAvatarStore((state) => state.updateAvatar);

  const skins = [
    { id: 'fair', name: 'Fair', color: '#FDBCB4' },
    { id: 'peachy', name: 'Peachy', color: '#F8B88B' },
    { id: 'tan', name: 'Tan', color: '#D4A574' },
    { id: 'brown', name: 'Brown', color: '#B08968' },
    { id: 'dark', name: 'Dark', color: '#8B6F47' },
  ];

  return (
    <div className="skin-selector">
      {skins.map((skin) => (
        <button
          key={skin.id}
          className={`skin-option ${currentSkin === skin.id ? 'active' : ''}`}
          style={{ backgroundColor: skin.color }}
          onClick={() => updateAvatar({ skin: skin.id })}
          title={skin.name}
        >
          {skin.name}
        </button>
      ))}
    </div>
  );
}

export default SkinSelector;
