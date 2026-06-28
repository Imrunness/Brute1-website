import React, { useEffect, useRef } from 'react';
import { drawAvatar } from '../../utils/avatarRenderer';
import '../../styles/AvatarCanvas.css';

function AvatarCanvas({ avatar }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      drawAvatar(ctx, avatar, canvas.width, canvas.height);
    }
  }, [avatar]);

  return (
    <div className="avatar-canvas-container">
      <canvas
        ref={canvasRef}
        width={300}
        height={400}
        className="avatar-canvas"
      />
    </div>
  );
}

export default AvatarCanvas;
