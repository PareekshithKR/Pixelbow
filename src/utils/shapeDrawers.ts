import { ColorData } from '../types';

export function drawCircle(ctx: CanvasRenderingContext2D, colors: ColorData[], centerX: number, centerY: number, maxRadius: number) {
  let currentRadius = maxRadius;
  const radiusStep = maxRadius / colors.length;

  colors.forEach((color) => {
    ctx.fillStyle = color.hexColor;
    ctx.beginPath();
    ctx.arc(centerX, centerY, currentRadius, 0, Math.PI * 2);
    ctx.arc(centerX, centerY, Math.max(0, currentRadius - radiusStep), 0, Math.PI * 2, true);
    ctx.fill();
    currentRadius -= radiusStep;
  });
}

export function drawRectangle(ctx: CanvasRenderingContext2D, colors: ColorData[], width: number, height: number) {
  const bandHeight = height / colors.length;
  
  colors.forEach((color, index) => {
    ctx.fillStyle = color.hexColor;
    ctx.fillRect(0, index * bandHeight, width, bandHeight);
  });
}

export function drawSpiral(ctx: CanvasRenderingContext2D, colors: ColorData[], centerX: number, centerY: number, maxRadius: number) {
  const totalAngle = Math.PI * 6; // 3 full rotations
  const angleStep = totalAngle / colors.length;
  
  colors.forEach((color, index) => {
    const angle = index * angleStep;
    const radius = (index / colors.length) * maxRadius;
    const nextAngle = (index + 1) * angleStep;
    const nextRadius = ((index + 1) / colors.length) * maxRadius;
    
    ctx.strokeStyle = color.hexColor;
    ctx.lineWidth = 8;
    ctx.beginPath();
    
    // Draw spiral segment
    for (let a = angle; a <= nextAngle; a += 0.1) {
      const r = radius + ((a - angle) / angleStep) * (nextRadius - radius);
      const x = centerX + r * Math.cos(a);
      const y = centerY + r * Math.sin(a);
      
      if (a === angle) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  });
}

export function drawArc(ctx: CanvasRenderingContext2D, colors: ColorData[], centerX: number, centerY: number, maxRadius: number) {
  const startAngle = Math.PI;
  const endAngle = 2 * Math.PI;
  const totalAngle = endAngle - startAngle;
  const angleStep = totalAngle / colors.length;
  const arcWidth = 30;
  
  colors.forEach((color, index) => {
    const angle1 = startAngle + index * angleStep;
    const angle2 = startAngle + (index + 1) * angleStep;
    
    ctx.fillStyle = color.hexColor;
    ctx.beginPath();
    ctx.arc(centerX, centerY, maxRadius, angle1, angle2);
    ctx.arc(centerX, centerY, maxRadius - arcWidth, angle2, angle1, true);
    ctx.fill();
  });
}

export function drawBanana(ctx: CanvasRenderingContext2D, colors: ColorData[], centerX: number, centerY: number, maxRadius: number) {
  // Create banana shape path
  const bananaPath = new Path2D();
  bananaPath.moveTo(centerX - maxRadius * 0.8, centerY);
  bananaPath.quadraticCurveTo(centerX - maxRadius * 0.4, centerY - maxRadius * 0.6, centerX + maxRadius * 0.4, centerY - maxRadius * 0.3);
  bananaPath.quadraticCurveTo(centerX + maxRadius * 0.8, centerY - maxRadius * 0.1, centerX + maxRadius * 0.6, centerY + maxRadius * 0.2);
  bananaPath.quadraticCurveTo(centerX + maxRadius * 0.2, centerY + maxRadius * 0.4, centerX - maxRadius * 0.6, centerY + maxRadius * 0.1);
  bananaPath.closePath();

  // Fill with colors in bands
  const bandHeight = (maxRadius * 1.2) / colors.length;
  
  colors.forEach((color, index) => {
    ctx.save();
    ctx.clip(bananaPath);
    ctx.fillStyle = color.hexColor;
    ctx.fillRect(
      centerX - maxRadius, 
      centerY - maxRadius * 0.6 + index * bandHeight, 
      maxRadius * 2, 
      bandHeight
    );
    ctx.restore();
  });

  // Draw banana outline
  ctx.strokeStyle = '#FFD700';
  ctx.lineWidth = 3;
  ctx.stroke(bananaPath);
}

export function drawDuck(ctx: CanvasRenderingContext2D, colors: ColorData[], centerX: number, centerY: number, maxRadius: number) {
  // Simple duck silhouette
  const duckPath = new Path2D();
  duckPath.moveTo(centerX - maxRadius * 0.5, centerY + maxRadius * 0.3); // body start
  duckPath.quadraticCurveTo(centerX - maxRadius * 0.8, centerY, centerX - maxRadius * 0.6, centerY - maxRadius * 0.4); // back
  duckPath.quadraticCurveTo(centerX - maxRadius * 0.3, centerY - maxRadius * 0.6, centerX, centerY - maxRadius * 0.5); // head
  duckPath.lineTo(centerX + maxRadius * 0.3, centerY - maxRadius * 0.4); // beak
  duckPath.lineTo(centerX + maxRadius * 0.1, centerY - maxRadius * 0.3);
  duckPath.quadraticCurveTo(centerX + maxRadius * 0.4, centerY, centerX + maxRadius * 0.2, centerY + maxRadius * 0.4); // belly
  duckPath.closePath();

  // Fill with color bands
  const bandWidth = (maxRadius * 1.2) / colors.length;
  
  colors.forEach((color, index) => {
    ctx.save();
    ctx.clip(duckPath);
    ctx.fillStyle = color.hexColor;
    ctx.fillRect(
      centerX - maxRadius * 0.8 + index * bandWidth,
      centerY - maxRadius * 0.6,
      bandWidth,
      maxRadius * 1.2
    );
    ctx.restore();
  });

  // Draw duck outline
  ctx.strokeStyle = '#FFA500';
  ctx.lineWidth = 3;
  ctx.stroke(duckPath);
}

export function drawUnicorn(ctx: CanvasRenderingContext2D, colors: ColorData[], centerX: number, centerY: number, maxRadius: number) {
  // Unicorn head silhouette with horn
  const unicornPath = new Path2D();
  unicornPath.moveTo(centerX, centerY - maxRadius * 0.8); // horn tip
  unicornPath.lineTo(centerX - maxRadius * 0.1, centerY - maxRadius * 0.5); // horn base left
  unicornPath.lineTo(centerX + maxRadius * 0.1, centerY - maxRadius * 0.5); // horn base right
  unicornPath.quadraticCurveTo(centerX + maxRadius * 0.6, centerY - maxRadius * 0.3, centerX + maxRadius * 0.4, centerY + maxRadius * 0.2); // head right
  unicornPath.quadraticCurveTo(centerX + maxRadius * 0.2, centerY + maxRadius * 0.5, centerX - maxRadius * 0.2, centerY + maxRadius * 0.5); // muzzle
  unicornPath.quadraticCurveTo(centerX - maxRadius * 0.6, centerY + maxRadius * 0.2, centerX - maxRadius * 0.4, centerY - maxRadius * 0.3); // head left
  unicornPath.closePath();

  // Fill with rainbow bands
  const bandHeight = (maxRadius * 1.3) / colors.length;
  
  colors.forEach((color, index) => {
    ctx.save();
    ctx.clip(unicornPath);
    ctx.fillStyle = color.hexColor;
    ctx.fillRect(
      centerX - maxRadius,
      centerY - maxRadius * 0.8 + index * bandHeight,
      maxRadius * 2,
      bandHeight
    );
    ctx.restore();
  });

  // Add sparkles
  ctx.fillStyle = '#FFD700';
  for (let i = 0; i < 8; i++) {
    const sparkleX = centerX + (Math.random() - 0.5) * maxRadius * 1.5;
    const sparkleY = centerY + (Math.random() - 0.5) * maxRadius * 1.5;
    ctx.beginPath();
    ctx.arc(sparkleX, sparkleY, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Draw unicorn outline
  ctx.strokeStyle = '#E6E6FA';
  ctx.lineWidth = 3;
  ctx.stroke(unicornPath);
}

export function drawPotato(ctx: CanvasRenderingContext2D, colors: ColorData[], centerX: number, centerY: number, maxRadius: number) {
  // Potato shape (irregular oval)
  const potatoPath = new Path2D();
  potatoPath.ellipse(centerX, centerY, maxRadius * 0.8, maxRadius * 0.6, 0, 0, Math.PI * 2);
  
  // Add some potato bumps
  const bumpPath = new Path2D();
  bumpPath.ellipse(centerX + maxRadius * 0.3, centerY - maxRadius * 0.2, maxRadius * 0.2, maxRadius * 0.15, 0, 0, Math.PI * 2);
  bumpPath.ellipse(centerX - maxRadius * 0.4, centerY + maxRadius * 0.1, maxRadius * 0.15, maxRadius * 0.1, 0, 0, Math.PI * 2);

  // Combine paths
  const fullPotatoPath = new Path2D();
  fullPotatoPath.addPath(potatoPath);
  fullPotatoPath.addPath(bumpPath);

  // Fill with color stripes
  const stripeHeight = (maxRadius * 1.2) / colors.length;
  
  colors.forEach((color, index) => {
    ctx.save();
    ctx.clip(fullPotatoPath);
    ctx.fillStyle = color.hexColor;
    ctx.fillRect(
      centerX - maxRadius,
      centerY - maxRadius * 0.6 + index * stripeHeight,
      maxRadius * 2,
      stripeHeight
    );
    ctx.restore();
  });

  // Add potato eyes
  ctx.fillStyle = '#8B4513';
  ctx.beginPath();
  ctx.ellipse(centerX - maxRadius * 0.2, centerY - maxRadius * 0.1, 4, 6, Math.PI * 0.3, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.beginPath();
  ctx.ellipse(centerX + maxRadius * 0.3, centerY + maxRadius * 0.2, 3, 5, -Math.PI * 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Draw potato outline
  ctx.strokeStyle = '#D2691E';
  ctx.lineWidth = 3;
  ctx.stroke(fullPotatoPath);
}