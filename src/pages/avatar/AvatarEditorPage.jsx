import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAvatarStore } from '../../store/avatarStore';
import AvatarCanvas from '../../components/avatar/AvatarCanvas';
import AvatarCustomizer from '../../components/avatar/AvatarCustomizer';
import '../../styles/AvatarEditorPage.css';

function AvatarEditorPage() {
  const navigate = useNavigate();
  const avatar = useAvatarStore((state) => state.avatar);
  const resetAvatar = useAvatarStore((state) => state.resetAvatar);

  const handleSaveAvatar = () => {
    localStorage.setItem('userAvatar', JSON.stringify(avatar));
    alert('Avatar saved successfully!');
  };

  return (
    <div className="avatar-editor-page">
      <header className="editor-header">
        <h1>🎨 Avatar Creator</h1>
        <p>Create your unique 2D cartoon character</p>
      </header>

      <div className="editor-container">
        <div className="avatar-preview-section">
          <div className="canvas-wrapper">
            <AvatarCanvas avatar={avatar} />
          </div>
          <div className="avatar-actions">
            <button className="save-button" onClick={handleSaveAvatar}>
              💾 Save Avatar
            </button>
            <button className="reset-button" onClick={resetAvatar}>
              🔄 Reset
            </button>
          </div>
        </div>

        <div className="customizer-section">
          <AvatarCustomizer />
        </div>
      </div>
    </div>
  );
}

export default AvatarEditorPage;
