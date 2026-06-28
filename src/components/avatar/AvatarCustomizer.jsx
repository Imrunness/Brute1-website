import React from 'react';
import { useAvatarStore } from '../../store/avatarStore';
import SkinSelector from './customizers/SkinSelector';
import HairCustomizer from './customizers/HairCustomizer';
import FaceCustomizer from './customizers/FaceCustomizer';
import ClothingCustomizer from './customizers/ClothingCustomizer';
import AccessoriesCustomizer from './customizers/AccessoriesCustomizer';
import '../../styles/AvatarCustomizer.css';

function AvatarCustomizer() {
  const avatar = useAvatarStore((state) => state.avatar);

  return (
    <div className="customizer-panel">
      <h2>Character Customization</h2>
      
      <div className="customizer-sections">
        <section className="customizer-section">
          <h3>👤 Skin</h3>
          <SkinSelector currentSkin={avatar.skin} />
        </section>

        <section className="customizer-section">
          <h3>💇 Hair</h3>
          <HairCustomizer currentHair={avatar.hair} currentColor={avatar.hairColor} />
        </section>

        <section className="customizer-section">
          <h3>😊 Face & Eyes</h3>
          <FaceCustomizer
            currentFace={avatar.face}
            currentEyes={avatar.eyes}
            currentEyeColor={avatar.eyeColor}
            currentMouth={avatar.mouth}
          />
        </section>

        <section className="customizer-section">
          <h3>👕 Clothing</h3>
          <ClothingCustomizer
            currentClothing={avatar.clothing}
            currentColor={avatar.clothingColor}
          />
        </section>

        <section className="customizer-section">
          <h3>✨ Accessories</h3>
          <AccessoriesCustomizer currentAccessories={avatar.accessories} />
        </section>
      </div>
    </div>
  );
}

export default AvatarCustomizer;
