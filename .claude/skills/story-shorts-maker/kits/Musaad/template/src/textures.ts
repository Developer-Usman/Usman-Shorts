import * as THREE from "three";
import { random } from "remotion";

const cache = new Map<string, THREE.CanvasTexture>();
const make = (key: string, w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, srgb = true) => {
  const hit = cache.get(key);
  if (hit) return hit;
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  draw(el.getContext("2d") as CanvasRenderingContext2D);
  const t = new THREE.CanvasTexture(el);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, t);
  return t;
};

/** Mud plaster: blotches, cracks, and patches where the bricks show. */
export const plaster = (key: string, base: string, bump = false) =>
  make(`plaster-${key}-${bump}`, 1024, 1024, (c) => {
    const r = (n: string | number) => random(`${key}-${n}`);
    c.fillStyle = bump ? "#999" : base;
    c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 420; i++) {
      const x = r(`x${i}`) * 1024, y = r(`y${i}`) * 1024, s = 20 + r(`s${i}`) * 110;
      const g = c.createRadialGradient(x, y, 0, x, y, s);
      const dark = r(`d${i}`) > 0.5;
      g.addColorStop(0, dark ? "rgba(110,66,30,.13)" : "rgba(255,236,196,.14)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = g;
      c.fillRect(x - s, y - s, s * 2, s * 2);
    }
    for (let p = 0; p < 7; p++) {
      const px = 90 + r(`px${p}`) * 800, py = 90 + r(`py${p}`) * 800;
      for (let i = 0; i < 9; i++) {
        const row = Math.floor(i / 3);
        if (r(`skip${p}-${i}`) < 0.25) continue;
        c.fillStyle = bump ? "#444" : ["#a8693c", "#b87848", "#96592f"][i % 3];
        c.beginPath();
        c.roundRect(px + (i % 3) * 54 + (row % 2) * 26, py + row * 27, 48, 21, 5);
        c.fill();
      }
    }
    c.lineWidth = 2.5;
    c.strokeStyle = bump ? "#333" : "rgba(92,54,26,.45)";
    for (let i = 0; i < 12; i++) {
      let x = r(`cx${i}`) * 1024, y = r(`cy${i}`) * 1024;
      c.beginPath();
      c.moveTo(x, y);
      for (let k = 0; k < 7; k++) {
        x += (r(`cdx${i}-${k}`) - 0.5) * 60;
        y += r(`cdy${i}-${k}`) * 38;
        c.lineTo(x, y);
      }
      c.stroke();
    }
    for (let i = 0; i < 5000; i++) {
      c.fillStyle = r(`g${i}`) > 0.5 ? "rgba(255,240,210,.16)" : "rgba(70,40,20,.16)";
      c.fillRect(r(`gx${i}`) * 1024, r(`gy${i}`) * 1024, 2, 2);
    }
  }, !bump);

export const sand = () =>
  make("sand", 1024, 1024, (c) => {
    c.fillStyle = "#c99a62";
    c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 300; i++) {
      const x = random(`sx${i}`) * 1024, y = random(`sy${i}`) * 1024, s = 30 + random(`ss${i}`) * 90;
      const g = c.createRadialGradient(x, y, 0, x, y, s);
      g.addColorStop(0, random(`sd${i}`) > 0.5 ? "rgba(120,76,36,.16)" : "rgba(255,224,170,.16)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = g;
      c.fillRect(x - s, y - s, 2 * s, 2 * s);
    }
    for (let i = 0; i < 1500; i++) {
      c.fillStyle = random(`pc${i}`) > 0.5 ? "rgba(90,58,30,.35)" : "rgba(255,235,200,.4)";
      c.beginPath();
      c.ellipse(random(`px${i}`) * 1024, random(`py${i}`) * 1024, 1 + random(`pr${i}`) * 4, 1 + random(`pr${i}`) * 2.5, 0, 0, 7);
      c.fill();
    }
  });

export const rug = () =>
  make("rug", 700, 1000, (c) => {
    c.fillStyle = "#8e2434";
    c.fillRect(0, 0, 700, 1000);
    c.fillStyle = "#e9c27a";
    c.fillRect(28, 28, 644, 944);
    c.fillStyle = "#1d5a62";
    c.fillRect(44, 44, 612, 912);
    const dia = (x: number, y: number, w: number, h: number, col: string) => {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(x, y - h);
      c.lineTo(x + w, y);
      c.lineTo(x, y + h);
      c.lineTo(x - w, y);
      c.fill();
    };
    for (let i = 0; i < 12; i++) {
      dia(82, 85 + i * 75.5, 26, 30, i % 2 ? "#e9c27a" : "#d9603b");
      dia(618, 85 + i * 75.5, 26, 30, i % 2 ? "#e9c27a" : "#d9603b");
    }
    c.fillStyle = "#e9c27a";
    c.fillRect(118, 118, 464, 764);
    c.fillStyle = "#a83238";
    c.fillRect(130, 130, 440, 740);
    for (const y of [290, 500, 710]) {
      dia(350, y, 190, 130, "#1d3f5e");
      dia(350, y, 150, 100, "#e9c27a");
      dia(350, y, 122, 80, "#c94f38");
      dia(350, y, 62, 42, "#2c8078");
      dia(350, y, 26, 18, "#f6e3b4");
    }
    for (let i = 0; i < 9000; i++) {
      c.fillStyle = i % 2 ? "rgba(255,240,210,.09)" : "rgba(20,0,0,.12)";
      c.fillRect(random(`rx${i}`) * 700, random(`ry${i}`) * 1000, 5, 1.5);
    }
  });

/** Woven cloth with a stripe or a small repeated motif. */
export const cloth = (key: string, base: string, accent: string, kind: "stripe" | "motif" | "plain") =>
  make(`cloth-${key}`, 512, 512, (c) => {
    c.fillStyle = base;
    c.fillRect(0, 0, 512, 512);
    c.fillStyle = accent;
    if (kind === "stripe") for (let i = 0; i < 8; i++) c.fillRect(i * 64, 0, 14, 512);
    if (kind === "motif")
      for (let i = 0; i < 6; i++)
        for (let k = 0; k < 6; k++) {
          const x = 42 + i * 85.3, y = 42 + k * 85.3;
          for (let p = 0; p < 4; p++) {
            c.beginPath();
            c.ellipse(x + Math.cos((p * Math.PI) / 2) * 11, y + Math.sin((p * Math.PI) / 2) * 11, 7, 7, 0, 0, 7);
            c.fill();
          }
        }
    for (let y = 0; y < 512; y += 4) {
      c.fillStyle = "rgba(0,0,0,.07)";
      c.fillRect(0, y, 512, 1.5);
      c.fillRect(y, 0, 1.5, 512);
    }
  });
