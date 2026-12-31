import * as THREE from 'three';

function createCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
}

export function createAsphaltTexture(repeatX = 1, repeatY = 10) {
  const canvas = createCanvas(256, 512);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#272c32';
  ctx.fillRect(0, 0, 256, 512);

  for (let i = 0; i < 6000; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 512;
    const shade = 32 + Math.floor(Math.random() * 28);
    ctx.fillStyle = `rgb(${shade},${shade + 2},${shade + 5})`;
    ctx.fillRect(x, y, 2, 2);
  }

  ctx.fillStyle = 'rgba(240, 240, 232, 0.8)';
  ctx.fillRect(10, 0, 4, 512);
  ctx.fillRect(242, 0, 4, 512);

  ctx.fillStyle = 'rgba(245, 208, 105, 0.88)';
  for (let y = 16; y < 512; y += 64) {
    ctx.fillRect(125, y, 6, 34);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function createGrassTexture(repeat = 28) {
  const canvas = createCanvas(256, 256);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#3b6a32';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 7500; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const g = 82 + Math.floor(Math.random() * 52);
    const r = Math.floor(g * 0.54);
    const b = Math.floor(g * 0.41);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(x, y, 2, 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPaverTexture(repeatX = 6, repeatY = 6) {
  const canvas = createCanvas(256, 256);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#b4ac9d';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(70, 65, 58, 0.35)';
  ctx.lineWidth = 2;
  const step = 32;
  for (let y = 0; y < 256; y += step) {
    for (let x = 0; x < 256; x += step) {
      const offset = (y / step) % 2 === 0 ? 0 : step / 2;
      const shade = 172 + Math.floor(Math.random() * 24);
      ctx.fillStyle = `rgb(${shade},${shade - 6},${shade - 15})`;
      ctx.fillRect((x + offset) % 256, y, step - 2, step - 2);
      ctx.strokeRect((x + offset) % 256, y, step - 2, step - 2);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWoodSlatTexture() {
  const canvas = createCanvas(256, 256);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#6f4528';
  ctx.fillRect(0, 0, 256, 256);

  for (let x = 0; x < 256; x += 16) {
    const shade = Math.floor(Math.random() * 18) - 9;
    ctx.fillStyle = `rgb(${128 + shade},${79 + shade},${44 + shade})`;
    ctx.fillRect(x, 0, 12, 256);
    ctx.fillStyle = '#3b2313';
    ctx.fillRect(x + 12, 0, 4, 256);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createStuccoTexture() {
  const canvas = createCanvas(256, 256);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#efe8dc';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 4000; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const v = 228 + Math.floor(Math.random() * 20);
    ctx.fillStyle = `rgb(${v},${v - 6},${v - 16})`;
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
