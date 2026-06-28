export function drawAvatar(ctx, avatar, width, height) {
  ctx.fillStyle = avatar.background;
  ctx.fillRect(0, 0, width, height);

  drawSkin(ctx, avatar, width, height);
  drawHair(ctx, avatar, width, height);
  drawEyes(ctx, avatar, width, height);
  drawMouth(ctx, avatar, width, height);
  drawClothing(ctx, avatar, width, height);
  drawAccessories(ctx, avatar, width, height);
}

function drawSkin(ctx, avatar, width, height) {
  const skinColors = {
    fair: '#FDBCB4',
    peachy: '#F8B88B',
    tan: '#D4A574',
    brown: '#B08968',
    dark: '#8B6F47',
  };

  ctx.fillStyle = skinColors[avatar.skin] || skinColors.peachy;
  
  ctx.beginPath();
  ctx.arc(width / 2, height * 0.35, 60, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.fillRect(width / 2 - 25, height * 0.55, 50, 30);
  ctx.fillRect(width / 2 - 70, height * 0.65, 140, 80);
}

function drawHair(ctx, avatar, width, height) {
  ctx.fillStyle = avatar.hairColor;

  switch (avatar.hair) {
    case 'short-messy':
      ctx.beginPath();
      ctx.moveTo(width / 2 - 60, height * 0.25);
      ctx.quadraticCurveTo(width / 2 - 65, height * 0.15, width / 2 - 40, height * 0.1);
      ctx.quadraticCurveTo(width / 2, height * 0.08, width / 2 + 40, height * 0.1);
      ctx.quadraticCurveTo(width / 2 + 65, height * 0.15, width / 2 + 60, height * 0.25);
      ctx.fill();
      break;
    case 'long-straight':
      ctx.fillRect(width / 2 - 65, height * 0.2, 30, 150);
      ctx.fillRect(width / 2 + 35, height * 0.2, 30, 150);
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.25, 65, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'curly':
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const x = width / 2 + Math.cos(angle) * 65;
        const y = height * 0.25 + Math.sin(angle) * 50;
        ctx.arc(x, y, 20, 0, Math.PI * 2);
      }
      ctx.fill();
      break;
    case 'spiky':
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const x1 = width / 2 + Math.cos(angle) * 60;
        const y1 = height * 0.25 + Math.sin(angle) * 50;
        const x2 = width / 2 + Math.cos(angle) * 85;
        const y2 = height * 0.15 + Math.sin(angle) * 70;
        ctx.beginPath();
        ctx.moveTo(width / 2, height * 0.25);
        ctx.lineTo(x2, y2);
        ctx.lineWidth = 15;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      break;
    case 'bald':
      break;
    default:
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.2, 65, 0, Math.PI);
      ctx.fill();
  }
}

function drawEyes(ctx, avatar, width, height) {
  const eyeY = height * 0.32;
  const leftEyeX = width / 2 - 25;
  const rightEyeX = width / 2 + 25;

  ctx.fillStyle = '#FFFFFF';
  
  switch (avatar.eyes) {
    case 'round':
      ctx.beginPath();
      ctx.arc(leftEyeX, eyeY, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rightEyeX, eyeY, 12, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'almond':
      drawAlmondEye(ctx, leftEyeX, eyeY);
      drawAlmondEye(ctx, rightEyeX, eyeY);
      break;
    default:
      ctx.beginPath();
      ctx.arc(leftEyeX, eyeY, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rightEyeX, eyeY, 12, 0, Math.PI * 2);
      ctx.fill();
  }

  ctx.fillStyle = avatar.eyeColor;
  ctx.beginPath();
  ctx.arc(leftEyeX, eyeY, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(rightEyeX, eyeY, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(leftEyeX - 2, eyeY - 2, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(rightEyeX - 2, eyeY - 2, 2, 0, Math.PI * 2);
  ctx.fill();
}

function drawAlmondEye(ctx, x, y) {
  ctx.beginPath();
  ctx.ellipse(x, y, 14, 10, 0.3, 0, Math.PI * 2);
  ctx.fill();
}

function drawMouth(ctx, avatar, width, height) {
  const mouthY = height * 0.42;
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2;

  switch (avatar.mouth) {
    case 'smile':
      ctx.beginPath();
      ctx.arc(width / 2, mouthY, 15, 0, Math.PI);
      ctx.stroke();
      break;
    case 'big-smile':
      ctx.beginPath();
      ctx.arc(width / 2, mouthY, 20, 0, Math.PI);
      ctx.stroke();
      break;
    case 'open':
      ctx.beginPath();
      ctx.ellipse(width / 2, mouthY, 15, 20, 0, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case 'tongue-out':
      ctx.beginPath();
      ctx.arc(width / 2, mouthY - 10, 12, 0, Math.PI);
      ctx.stroke();
      ctx.fillStyle = '#FF69B4';
      ctx.beginPath();
      ctx.ellipse(width / 2, mouthY + 15, 10, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    default:
      ctx.beginPath();
      ctx.arc(width / 2, mouthY, 15, 0, Math.PI);
      ctx.stroke();
  }
}

function drawClothing(ctx, avatar, width, height) {
  const clothingY = height * 0.65;
  ctx.fillStyle = avatar.clothingColor;

  switch (avatar.clothing) {
    case 'hoodie':
      ctx.fillRect(width / 2 - 70, clothingY, 140, 80);
      ctx.strokeStyle = avatar.clothingColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.3, 70, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case 't-shirt':
      ctx.fillRect(width / 2 - 70, clothingY, 140, 70);
      ctx.fillRect(width / 2 - 75, clothingY + 10, 10, 40);
      ctx.fillRect(width / 2 + 65, clothingY + 10, 10, 40);
      break;
    case 'jacket':
      ctx.fillRect(width / 2 - 75, clothingY, 150, 80);
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(width / 2, clothingY);
      ctx.lineTo(width / 2, clothingY + 80);
      ctx.stroke();
      break;
    default:
      ctx.fillRect(width / 2 - 70, clothingY, 140, 70);
  }
}

function drawAccessories(ctx, avatar, width, height) {
  avatar.accessories.forEach((accessory) => {
    switch (accessory.id) {
      case 'glasses':
        drawGlasses(ctx, width, height);
        break;
      case 'sunglasses':
        drawSunglasses(ctx, width, height);
        break;
      case 'hat':
        drawHat(ctx, width, height);
        break;
      case 'headphones':
        drawHeadphones(ctx, width, height);
        break;
      default:
        break;
    }
  });
}

function drawGlasses(ctx, width, height) {
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 3;
  const eyeY = height * 0.32;
  
  ctx.beginPath();
  ctx.arc(width / 2 - 25, eyeY, 14, 0, Math.PI * 2);
  ctx.stroke();
  
  ctx.beginPath();
  ctx.arc(width / 2 + 25, eyeY, 14, 0, Math.PI * 2);
  ctx.stroke();
  
  ctx.beginPath();
  ctx.moveTo(width / 2 - 11, eyeY);
  ctx.lineTo(width / 2 + 11, eyeY);
  ctx.stroke();
}

function drawSunglasses(ctx, width, height) {
  ctx.fillStyle = '#000000';
  const eyeY = height * 0.32;
  
  ctx.beginPath();
  ctx.arc(width / 2 - 25, eyeY, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(width / 2 + 25, eyeY, 14, 0, Math.PI * 2);
  ctx.fill();
}

function drawHat(ctx, width, height) {
  ctx.fillStyle = '#8B0000';
  ctx.beginPath();
  ctx.ellipse(width / 2, height * 0.08, 70, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawHeadphones(ctx, width, height) {
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  
  ctx.beginPath();
  ctx.arc(width / 2 - 50, height * 0.25, 40, Math.PI * 0.3, Math.PI * 0.7);
  ctx.stroke();
  
  ctx.beginPath();
  ctx.arc(width / 2 + 50, height * 0.25, 40, Math.PI * 0.3, Math.PI * 0.7);
  ctx.stroke();
  
  ctx.fillStyle = '#333333';
  ctx.beginPath();
  ctx.arc(width / 2 - 60, height * 0.32, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(width / 2 + 60, height * 0.32, 12, 0, Math.PI * 2);
  ctx.fill();
}
