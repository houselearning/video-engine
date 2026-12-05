export class ProceduralScene {
  constructor(accent = '#61dafb') {
    this.accent = accent;
  }

  setAccent(accent) {
    this.accent = accent || '#61dafb';
  }

  render(ctx, width, height, sceneId, sceneTime, progress, meta = {}) {
    const accent = meta.accent || this.accent;
    const ease = progress < 0.5
      ? 2 * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 2) / 2;
    const cameraZoom = meta.cameraZoom || 1;
    const transitionPreset = meta.transitionPreset || 'cinematic';
    const baseZoom = transitionPreset === 'cut' ? 1 : transitionPreset === 'crossfade' ? 1 + ease * 0.06 : 1 + ease * 0.12;
    const zoom = cameraZoom * baseZoom;

    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(zoom, zoom);
    ctx.translate(-width / 2, -height / 2);

    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#111827');
    gradient.addColorStop(0.58, '#1d3550');
    gradient.addColorStop(1, '#244c63');
    ctx.fillStyle = gradient;
    ctx.fillRect(-width * 0.15, -height * 0.15, width * 1.3, height * 1.3);

    ctx.save();
    ctx.globalAlpha = 0.12;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1;
    const gridSize = Math.max(36, width / 26);
    for (let x = -gridSize; x <= width + gridSize; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + height * 0.08, height);
      ctx.stroke();
    }
    for (let y = 0; y <= height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    ctx.restore();

    this.drawParticles(ctx, width, height, sceneTime, accent);

    if (sceneId === 'hook') this.drawHook(ctx, width, height, ease, meta.title, accent);
    if (sceneId === 'concept') this.drawConcept(ctx, width, height, ease, meta.title, accent);
    if (sceneId === 'perspective') this.drawPerspective(ctx, width, height, ease, accent);
    if (sceneId === 'misconception') this.drawMisconception(ctx, width, height, ease, accent);
    if (sceneId === 'application') this.drawApplication(ctx, width, height, ease, meta.title, accent);

    const fade = progress < 0.08 ? progress / 0.08 : progress > 0.92 ? (1 - progress) / 0.08 : 1;
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, fade));
    ctx.restore();
    ctx.restore();
  }

  drawParticles(ctx, width, height, time, accent) {
    ctx.save();
    for (let index = 0; index < 18; index += 1) {
      const seed = index * 47;
      const x = ((seed * 11 + time * (18 + index % 5)) % (width + 80)) - 40;
      const y = ((seed * 7 + index * 31) % height);
      ctx.globalAlpha = 0.08 + (index % 4) * 0.025;
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(x, y, 1.5 + (index % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawPolygon(ctx, cx, cy, radius, sides, rotation, fill, stroke) {
    ctx.save();
    ctx.beginPath();
    for (let index = 0; index < sides; index += 1) {
      const angle = rotation + (Math.PI * 2 * index) / sides;
      const x = cx + Math.cos(angle) * radius;
      const y = cy + Math.sin(angle) * radius;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 3;
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  drawHook(ctx, width, height, ease, title, accent) {
    this.drawPolygon(ctx, width * 0.5, height * 0.55, Math.min(width, height) * 0.23, 6, -Math.PI / 2, 'rgba(97,218,251,.10)', accent);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.globalAlpha = ease;
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${Math.max(28, width * 0.038)}px Georgia, serif`;
    ctx.fillText(title, width * 0.5, height * 0.26);
    ctx.fillStyle = accent;
    ctx.font = `700 ${Math.max(16, width * 0.022)}px Arial`;
    ctx.fillText('START WITH THE QUESTION', width * 0.5, height * 0.72);
    ctx.restore();
  }

  drawConcept(ctx, width, height, ease, title, accent) {
    const cx = width * 0.5;
    const cy = height * 0.58;
    const radius = Math.min(width, height) * 0.2;
    ctx.save();
    ctx.globalAlpha = ease;
    ctx.strokeStyle = accent;
    ctx.fillStyle = 'rgba(255,255,255,.08)';
    ctx.lineWidth = 4;
    for (let ring = 0; ring < 3; ring += 1) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius - ring * radius * 0.18, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = `700 ${Math.max(18, width * 0.025)}px Arial`;
    ctx.fillText('KNOW  •  REPRESENT  •  APPLY', cx, cy + 8);
    ctx.fillStyle = accent;
    ctx.font = `700 ${Math.max(14, width * 0.016)}px Arial`;
    ctx.fillText(title.toUpperCase(), cx, height * 0.2);
    ctx.restore();
  }

  drawPerspective(ctx, width, height, ease, accent) {
    ctx.save();
    ctx.globalAlpha = ease;
    const y = height * 0.58;
    ctx.strokeStyle = accent;
    ctx.fillStyle = 'rgba(255,255,255,.08)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(width * 0.16, y);
    ctx.lineTo(width * 0.84, y);
    ctx.stroke();
    for (let index = 0; index < 4; index += 1) {
      const cx = width * (0.22 + index * 0.19);
      const radius = (28 + index * 12) * ease;
      this.drawPolygon(ctx, cx, y, radius, index % 2 ? 5 : 4, index * 0.28, 'rgba(255,255,255,.10)', accent);
    }
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = `700 ${Math.max(16, width * 0.022)}px Arial`;
    ctx.fillText('SYSTEM  →  SCALE  →  DETAILS  →  APPLICATION', width * 0.5, height * 0.82);
    ctx.restore();
  }

  drawMisconception(ctx, width, height, ease, accent) {
    ctx.save();
    ctx.globalAlpha = ease;
    ctx.strokeStyle = '#ffd166';
    ctx.fillStyle = 'rgba(255,209,102,.09)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(width * 0.16, height * 0.28, width * 0.68, height * 0.42, 18);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = `800 ${Math.max(20, width * 0.028)}px Arial`;
    ctx.fillText('CHECK THE ASSUMPTION', width * 0.5, height * 0.46);
    ctx.fillStyle = accent;
    ctx.font = `700 ${Math.max(14, width * 0.018)}px Arial`;
    ctx.fillText('units  •  signs  •  scale  •  conditions', width * 0.5, height * 0.58);
    ctx.restore();
  }

  drawApplication(ctx, width, height, ease, title, accent) {
    ctx.save();
    ctx.globalAlpha = ease;
    const cx = width * 0.5;
    const cy = height * 0.56;
    ctx.strokeStyle = accent;
    ctx.fillStyle = 'rgba(143,243,199,.10)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, Math.min(width, height) * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = `800 ${Math.max(18, width * 0.025)}px Arial`;
    ctx.fillText('EXPLAIN', cx, cy - 24);
    ctx.fillText('PREDICT', cx, cy + 14);
    ctx.fillText('VERIFY', cx, cy + 52);
    ctx.fillStyle = accent;
    ctx.font = `700 ${Math.max(14, width * 0.016)}px Arial`;
    ctx.fillText(title.toUpperCase(), cx, height * 0.86);
    ctx.restore();
  }
}
