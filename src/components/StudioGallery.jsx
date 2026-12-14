import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { WORK } from '../data/portfolioData';

export function StudioGallery({ isOpen, still }) {
  const roomCanvasRef = useRef(null);
  const tagRefs = useRef({});
  const leaveHandlerRef = useRef(null);

  const [hint, setHint] = useState('Tap an object');
  const [canLeave, setCanLeave] = useState(false);
  const [projectUrl, setProjectUrl] = useState('');
  const [webglFailed, setWebglFailed] = useState(false);
  const [activeKey, setActiveKey] = useState(null);

  useEffect(() => {
    if (!isOpen) {
      leaveHandlerRef.current?.(true);
      return;
    }

    const cv = roomCanvasRef.current;
    if (!cv) return;

    let R;
    try {
      R = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
    } catch {
      setWebglFailed(true);
      return;
    }

    R.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    R.shadowMap.enabled = true;

    const sc = new THREE.Scene();
    sc.background = new THREE.Color(0x171a22);
    const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    sc.add(new THREE.HemisphereLight(0xdfe8ff, 0x3a2a22, 0.75));

    const sun = new THREE.DirectionalLight(0xfff0dd, 0.8);
    sun.position.set(4, 9, 7);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 });
    sc.add(sun);

    const M = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 });
    const put = (geo, mat, p, x, y, z) => {
      const o = new THREE.Mesh(geo, mat.isMaterial ? mat : M(mat));
      o.position.set(x, y, z);
      o.castShadow = o.receiveShadow = true;
      p.add(o);
      return o;
    };

    const faces = {};
    const face = (k, p, w, h, cw, ch, x, y, z) => {
      const c = document.createElement('canvas');
      c.width = cw;
      c.height = ch;
      const t = new THREE.CanvasTexture(c);
      const mesh = put(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ map: t }),
        p,
        x,
        y,
        z
      );
      mesh.castShadow = false;
      faces[k] = { c, t, mesh, w, h, hits: [] };
    };

    const box = (p, w, h, d, c, x, y, z) =>
      put(new THREE.BoxGeometry(w, h, d), c, p, x, y, z);
    const cyl = (p, r, h, c, x, y, z) =>
      put(new THREE.CylinderGeometry(r, r, h, 24), c, p, x, y, z);

    // Room & desk
    box(sc, 16, 0.2, 10, 0x6b4a35, 0, -0.1, 0);
    box(sc, 16, 8, 0.2, 0x3b4563, 0, 4, -4);
    box(sc, 0.2, 8, 10, 0x2f3650, -8, 4, 0);
    box(sc, 6, 0.05, 4, 0x8a3b52, 0, 0.03, 1);
    box(sc, 5, 0.18, 2, 0xc89464, 0, 1.8, -2);
    [-2.3, 2.3].forEach((x) => box(sc, 0.15, 1.8, 1.7, 0x222222, x, 0.9, -2));

    const spots = {};
    const obj = (k, x, y, z) => {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.userData.k = k;
      sc.add(g);
      spots[k] = g;
      return g;
    };

    const pics = {};
    const videoEl = document.createElement('video');
    videoEl.loop = true;
    videoEl.playsInline = true;
    videoEl.crossOrigin = 'anonymous';
    const stopVideo = () => {
      videoEl.pause();
      if (videoEl.getAttribute('src')) {
        videoEl.removeAttribute('src');
        videoEl.load();
      }
    };
    const playVideo = (src) => {
      if (!src) return;
      if (videoEl.getAttribute('src') !== src) {
        videoEl.src = src;
        videoEl.muted = false;
        videoEl.play().catch(() => {
          videoEl.muted = true;
          videoEl.play().catch(() => {});
        });
      }
    };
    function art(x, px, py, w, h, label, hue, src) {
      const im =
        src && (pics[src] || (pics[src] = Object.assign(new Image(), { src })));
      if (im && im.complete && im.width) {
        x.drawImage(im, px, py, w, h);
      } else {
        const g = x.createLinearGradient(px, py, px + w, py + h);
        g.addColorStop(0, `hsl(${hue} 75% 58%)`);
        g.addColorStop(1, `hsl(${hue + 70} 60% 18%)`);
        x.fillStyle = g;
        x.fillRect(px, py, w, h);
      }
      if (label) {
        x.fillStyle = '#fff';
        x.font = `800 ${Math.max(18, Math.min(34, w / 9))}px sans-serif`;
        x.textAlign = 'center';
        x.fillText(label, px + w / 2, py + h / 2 + 10, w - 16);
      }
    }

    // Computer: video editing
    let g = obj('video', 0, 1.9, -2.2);
    box(g, 2.5, 1.5, 0.1, 0x111111, 0, 1.15, 0);
    face('video', g, 2.3, 1.3, 800, 450, 0, 1.15, 0.06);
    box(g, 0.15, 0.5, 0.1, 0x999999, 0, 0.25, 0);
    box(g, 0.8, 0.05, 0.5, 0x999999, 0, 0.03, 0);
    box(g, 1.4, 0.06, 0.45, 0xdddddd, 0, 0.03, 0.8);
    box(g, 0.2, 0.08, 0.3, 0xdddddd, 1, 0.04, 0.8);

    // Book stand: design and presentations
    const books = [];
    g = obj('design', -5.2, 0, -3.4);
    [-1.1, 1.1].forEach((x) => box(g, 0.12, 4, 0.8, 0x8a5a3b, x, 2, 0));
    [0.3, 1.5, 2.7, 3.9].forEach((y, row) => {
      box(g, 2.3, 0.1, 0.8, 0x8a5a3b, 0, y, 0);
      if (row < 3 && row !== 1) {
        for (let i = 0; i < 9; i++) {
          const h = 0.7 + (((i * 7 + row) % 4) * 0.1);
          box(
            g,
            0.18,
            h,
            0.6,
            [0xe85d75, 0xf2b134, 0x3bb6a5, 0x5b7cfa, 0xf4f1ea][(i + row * 2) % 5],
            -0.9 + i * 0.22,
            y + h / 2 + 0.05,
            0
          );
        }
      }
    });
    const bookNames = Object.keys(WORK.design[2]);
    bookNames.forEach((n, i) => {
      const c = document.createElement('canvas');
      c.width = 200;
      c.height = 300;
      art(c.getContext('2d'), 0, 0, 200, 300, n, [215, 340, 45][i % 3]);
      const bx = (i - (bookNames.length - 1) / 2) * 0.72;
      const b = put(
        new THREE.BoxGeometry(0.62, 0.92, 0.12),
        [0, 1, 2, 3, 4, 5].map((f) =>
          f === 4
            ? new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c) })
            : M(0x222222)
        ),
        g,
        bx,
        2.07,
        0.36
      );
      b.userData.book = n;
      books.push(b);
    });

    // Camera on tripod
    g = obj('photo', 4.6, 0, -1.2);
    [0, 2.1, 4.2].forEach((a) => {
      const l = cyl(
        g,
        0.05,
        2.4,
        0x222222,
        Math.cos(a) * 0.4,
        1.1,
        Math.sin(a) * 0.4
      );
      l.rotation.set(-Math.sin(a) * 0.33, 0, Math.cos(a) * 0.33);
    });
    box(g, 1, 0.65, 0.5, 0x1b1b1f, 0, 2.55, 0);
    cyl(g, 0.27, 0.45, 0x333844, 0, 2.55, -0.45).rotation.x = Math.PI / 2;
    face('photo', g, 0.72, 0.48, 720, 480, -0.08, 2.53, 0.26);
    box(g, 0.3, 0.15, 0.3, 0xc4141c, 0.25, 2.95, 0);

    // Laptop: websites
    g = obj('web', -1.8, 1.9, -1.6);
    box(g, 1.1, 0.06, 0.75, 0xb8bec8, 0, 0.03, 0);
    box(g, 1.1, 0.72, 0.05, 0xb8bec8, 0, 0.4, -0.4);
    face('web', g, 1, 0.62, 800, 496, 0, 0.41, -0.37);

    // Phone: social media
    g = obj('social', 1.9, 1.9, -1.5);
    box(g, 0.46, 0.86, 0.07, 0x111111, 0, 0.52, 0);
    face('social', g, 0.4, 0.76, 400, 760, 0, 0.52, 0.042);
    box(g, 0.4, 0.1, 0.3, 0x999999, 0, 0.05, 0);

    // Arcade cabinet: games
    g = obj('games', 5.9, 0, -3);
    box(g, 1.5, 2, 1.2, 0x6a35c9, 0, 1, 0);
    box(g, 1.5, 1.4, 0.8, 0x6a35c9, 0, 2.7, -0.2);
    face('games', g, 1.2, 0.9, 640, 480, 0, 2.7, 0.23);
    box(g, 1.5, 0.15, 0.7, 0x222222, 0, 2, 0.55);
    cyl(g, 0.05, 0.35, 0xdddddd, -0.35, 2.2, 0.6);
    put(new THREE.SphereGeometry(0.12, 16, 12), 0xff3344, g, -0.35, 2.4, 0.6);
    [0.15, 0.45].forEach((x) => cyl(g, 0.11, 0.08, 0xf2b134, x, 2.1, 0.6));
    box(g, 1.5, 0.4, 0.9, 0xf2b134, 0, 3.6, -0.15);

    // Wall chart: ads
    g = obj('ads', 2.9, 4.6, -3.85);
    box(g, 2.9, 2, 0.08, 0xbbbbbb, 0, 0, 0);
    face('ads', g, 2.7, 1.8, 720, 480, 0, 0, 0.05);

    // Decoration: plant and lamp
    cyl(sc, 0.35, 0.6, 0xd9774f, -6.8, 0.3, 0);
    put(new THREE.IcosahedronGeometry(0.75, 0), 0x3f9b63, sc, -6.8, 1.3, 0);
    const lamp = new THREE.PointLight(0xffc37a, 0.9, 8);
    lamp.position.set(-2.4, 3.2, -2);
    sc.add(lamp);
    cyl(sc, 0.04, 1, 0x222222, -2.4, 2.4, -2.4);
    put(new THREE.ConeGeometry(0.35, 0.4, 20), 0xf2b134, sc, -2.4, 3, -2.3);

    // Open book: two pages and one turning leaf
    const BK = new THREE.Group();
    BK.position.set(-4.4, 2.7, 0.4);
    BK.visible = false;
    sc.add(BK);
    const page = (side) => {
      const c = document.createElement('canvas');
      c.width = 420;
      c.height = 570;
      const t = new THREE.CanvasTexture(c);
      const geo = new THREE.PlaneGeometry(1.4, 1.9);
      geo.translate(0.7, 0, 0);
      if (side === THREE.BackSide) {
        t.repeat.x = -1;
        t.offset.x = 1;
      }
      return {
        c,
        t,
        m: new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, side })),
      };
    };
    const L = page(THREE.FrontSide);
    const Rt = page(THREE.FrontSide);
    const F = page(THREE.FrontSide);
    const B = page(THREE.BackSide);
    const leaf = new THREE.Group();
    L.m.position.x = -1.4;
    leaf.position.z = 0.02;
    leaf.add(F.m, B.m);
    BK.add(L.m, Rt.m, leaf);
    box(BK, 2.95, 2.02, 0.06, 0x4a2c1c, 0, 0, -0.05);

    let at = null;
    const state = {};
    let book = null;
    let spread = 0;
    let turn = null;
    let grow = 0;
    const from = new THREE.Vector3();

    function drawPage(p, n) {
      const x = p.c.getContext('2d');
      const list = WORK.design[2][book] || [];
      x.fillStyle = '#f6f1e6';
      x.fillRect(0, 0, 420, 570);
      x.fillStyle = '#222';
      x.textAlign = 'center';
      if (list[n]) {
        const [t, u, img] = list[n];
        art(x, 30, 40, 360, 400, t, ((n + 1) * 67) % 360, img);
        x.fillStyle = '#222';
        x.font = '600 26px sans-serif';
        x.fillText(t, 210, 488);
        x.font = '20px sans-serif';
        x.fillText(u ? 'Tap page to open' : 'Link coming soon', 210, 522);
      }
      x.textAlign = 'left';
      x.fillStyle = '#0002';
      x.fillRect(p === L ? 400 : 0, 0, 20, 570);
      p.t.needsUpdate = true;
    }

    const spreads = () => Math.max(1, Math.ceil((WORK.design[2][book] || []).length / 2));

    function settle() {
      leaf.visible = false;
      drawPage(L, spread * 2);
      drawPage(Rt, spread * 2 + 1);
      const it = WORK.design[2][book] || [];
      setProjectUrl((it[spread * 2] || it[spread * 2 + 1] || [])[1] || '');
    }

    function flip(d) {
      if (turn || spread + d < 0 || spread + d >= spreads()) return;
      const a = d > 0 ? spread : spread - 1;
      drawPage(F, a * 2 + 1);
      drawPage(B, a * 2 + 2);
      drawPage(L, a * 2);
      drawPage(Rt, a * 2 + 3);
      leaf.visible = true;
      leaf.rotation.y = d > 0 ? 0 : -Math.PI;
      turn = { d, t: 0 };
    }

    function paint(k, time = 0) {
      const sf = faces[k];
      const x = sf.c.getContext('2d');
      const W = sf.c.width;
      const H = sf.c.height;
      const st = state[k] || {};
      const dirs = WORK[k][2];
      sf.hits = [];

      const text = (t, px, py, size, col = '#fff') => {
        x.fillStyle = col;
        x.font = `600 ${size}px sans-serif`;
        x.textAlign = 'center';
        x.fillText(t, px, py, W - 30);
      };

      x.fillStyle = '#141824';
      x.fillRect(0, 0, W, H);

      if (typeof dirs === 'string') {
        x.fillStyle = '#ffffff18';
        x.fillRect(0, 0, W, 76);
        text(WORK[k][0], W / 2, 50, 32);
        const words = dirs.split(' ');
        const lines = [];
        let curLine = '';
        const fontSize = W < 500 ? 24 : 30;
        x.font = `500 ${fontSize}px sans-serif`;
        words.forEach((word) => {
          const test = curLine ? `${curLine} ${word}` : word;
          if (x.measureText(test).width > W - 80) {
            if (curLine) lines.push(curLine);
            curLine = word;
          } else {
            curLine = test;
          }
        });
        if (curLine) lines.push(curLine);
        const lineH = fontSize * 1.45;
        const startY = H / 2 - ((lines.length - 1) * lineH) / 2 + 20;
        lines.forEach((line, idx) => text(line, W / 2, startY + idx * lineH, fontSize, '#e2e8f0'));
        sf.t.needsUpdate = true;
        return;
      }

      if (k === 'photo') {
        const all = Object.values(dirs).flat();
        const n = (st.n || 0) % all.length;
        art(x, 0, 0, W, H, all[n][0], (n * 83 + 20) % 360, all[n][2]);
        x.strokeStyle = '#fff';
        x.lineWidth = 4;
        [
          [30, 30, 1, 1],
          [W - 30, 30, -1, 1],
          [30, H - 30, 1, -1],
          [W - 30, H - 30, -1, -1],
        ].forEach(([a, b, c, d]) => {
          x.beginPath();
          x.moveTo(a + c * 50, b);
          x.lineTo(a, b);
          x.lineTo(a, b + d * 50);
          x.stroke();
        });
        x.strokeRect(W / 2 - 45, H / 2 - 35, 90, 70);
        text('● REC   f/1.8   1/250   ISO 200', W / 2, 52, 22);
        if (performance.now() - (st.click || 0) < 160) {
          x.fillStyle = '#000';
          x.fillRect(0, 0, W, H);
        }
        sf.hits.push([
          0,
          0,
          W,
          H,
          () => {
            st.n = n + 1;
            st.click = performance.now();
            state[k] = st;
          },
        ]);
        if (at === k) setProjectUrl(all[n][1] || '');
      } else if (st.item) {
        const [t, u, img] = st.item;
        const isVideoFile = k === 'video' && u && /\.(mp4|webm|mov)$/i.test(u);
        if (isVideoFile && videoEl.readyState >= 2) {
          const vw = videoEl.videoWidth || W;
          const vh = videoEl.videoHeight || H;
          const scale = Math.min(W / vw, H / vh);
          const dw = vw * scale;
          const dh = vh * scale;
          x.fillStyle = '#0b0e16';
          x.fillRect(0, 0, W, H);
          x.drawImage(videoEl, (W - dw) / 2, (H - dh) / 2, dw, dh);
          const p = videoEl.duration ? videoEl.currentTime / videoEl.duration : 0;
          x.fillStyle = '#000a';
          x.fillRect(0, H - 70, W, 70);
          x.fillStyle = '#fff4';
          x.fillRect(40, H - 38, W - 80, 8);
          x.fillStyle = '#ff3b4e';
          x.fillRect(40, H - 38, (W - 80) * p, 8);
          text(videoEl.paused ? '▶ Tap to play' : '❚❚ Playing', W / 2, H - 14, 18);
        } else {
          art(x, 0, 0, W, H, '', (t.length * 47) % 360, img);
          if (k === 'video') {
            const p = (time * 0.08) % 1;
            x.fillStyle = '#000a';
            x.fillRect(0, H - 70, W, 70);
            x.fillStyle = '#fff4';
            x.fillRect(40, H - 38, W - 80, 8);
            x.fillStyle = '#ff3b4e';
            x.fillRect(40, H - 38, (W - 80) * p, 8);
            for (let i = 0; i < 24; i++) {
              x.fillStyle = '#ffffff88';
              const hh = 8 + Math.abs(Math.sin(time * 5 + i)) * 50;
              x.fillRect(W / 2 - 190 + i * 16, H / 2 + 90 - hh, 8, hh);
            }
          }
          text(t, W / 2, H / 2 - 20, 44);
          text(u ? 'Tap screen or “Open project” below' : 'Link coming soon', W / 2, H / 2 + 30, 24);
        }
        text('← Back', 70, 46, 26);
        sf.hits.push([
          0,
          0,
          180,
          80,
          () => {
            stopVideo();
            st.item = null;
            setProjectUrl('');
          },
        ]);
        if (isVideoFile) {
          sf.hits.push([
            0,
            80,
            W,
            H - 80,
            () => {
              if (videoEl.paused) videoEl.play().catch(() => {});
              else videoEl.pause();
            },
          ]);
        } else if (u) {
          sf.hits.push([
            0,
            80,
            W,
            H - 80,
            () => {
              window.open(u, '_blank', 'noopener,noreferrer');
            },
          ]);
        }
      } else {
        const folders = k === 'video' && !st.dir;
        const names = folders
          ? Object.keys(dirs).map((d) => [d])
          : st.dir
            ? dirs[st.dir]
            : Object.values(dirs).flat();
        x.fillStyle = '#ffffff18';
        x.fillRect(0, 0, W, 76);
        text(st.dir || WORK[k][0], W / 2, 50, 32);
        if (st.dir) {
          text('← Back', 70, 48, 26);
          sf.hits.push([0, 0, 180, 80, () => (st.dir = null)]);
        }
        const cols = W < 500 ? 1 : names.length > 4 ? 3 : 2;
        const rows = Math.ceil(names.length / cols);
        const tw = (W - 24 * (cols + 1)) / cols;
        const th = Math.min(190, (H - 100 - 20 * rows) / rows);
        names.forEach((it, i) => {
          const px = 24 + (i % cols) * (tw + 24);
          const py = 100 + ((i / cols) | 0) * (th + 20);
          if (folders) {
            x.fillStyle = '#f2b134';
            x.fillRect(px + tw * 0.3, py + 8, tw * 0.18, 18);
            x.fillRect(px + tw * 0.3, py + 22, tw * 0.4, th * 0.5);
            text(it[0], px + tw / 2, py + th - 10, 28);
          } else {
            art(x, px, py, tw, th, it[0], (i * 71 + 200) % 360, it[2]);
          }
          sf.hits.push([
            px,
            py,
            tw,
            th,
            () => {
              if (folders) st.dir = it[0];
              else {
                st.item = it;
                if (at === k) setProjectUrl(it[1] || '');
                if (k === 'video' && it[1]) playVideo(it[1]);
              }
              state[k] = st;
            },
          ]);
        });
      }
      sf.t.needsUpdate = true;
    }

    Object.keys(faces).forEach((k) => paint(k));

    function go(k) {
      stopVideo();
      at = k;
      setActiveKey(k);
      book = null;
      BK.visible = false;
      state[k] = {};
      setProjectUrl('');
      setCanLeave(true);
      setHint(
        typeof WORK[k][2] === 'string'
          ? 'Tap Back to room when done'
          : {
              video: 'Tap a folder',
              design: 'Choose a book',
              photo: 'Tap the screen for the next shot',
            }[k] || 'Tap the screen'
      );
      if (k !== 'design') paint(k);
    }

    function home() {
      stopVideo();
      at = null;
      setActiveKey(null);
      book = null;
      turn = null;
      BK.visible = false;
      books.forEach((b) => (b.visible = true));
      setProjectUrl('');
      setCanLeave(false);
      setHint('Tap an object');
    }

    leaveHandlerRef.current = (forceHome = false) => {
      if (!forceHome && book) {
        book = null;
        BK.visible = false;
        books.forEach((b) => (b.visible = true));
        setProjectUrl('');
        setHint('Choose a book');
      } else {
        home();
      }
    };

    // Expose go for tag buttons
    Object.entries(tagRefs.current).forEach(([k, btn]) => {
      if (btn) btn.onclick = () => go(k);
    });

    const ray = new THREE.Raycaster();
    const ptr = new THREE.Vector2();
    const cast = (e, list) => {
      ptr.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -(e.clientY / window.innerHeight) * 2 + 1
      );
      ray.setFromCamera(ptr, cam);
      return ray.intersectObjects(list, true)[0];
    };
    const objAt = (e) => {
      const h = cast(e, Object.values(spots));
      if (!h) return;
      let o = h.object;
      while (o && !o.userData.k) o = o.parent;
      return o && o.userData.k;
    };

    let yaw = 0;
    let drag = null;
    let hover = null;
    let moved = 0;

    function tap(e) {
      if (!at) {
        const k = objAt(e);
        if (k) go(k);
        return;
      }
      if (book) {
        const h = cast(e, [L.m, Rt.m]);
        if (h) {
          const list = WORK.design[2][book] || [];
          const idx = spread * 2 + (h.object === Rt.m ? 1 : 0);
          const url = list[idx]?.[1];
          if (url) {
            setProjectUrl(url);
            window.open(url, '_blank', 'noopener,noreferrer');
          }
        }
        return;
      }
      if (at === 'design') {
        const h = cast(e, books);
        if (h) {
          const b = h.object;
          book = b.userData.book;
          spread = 0;
          turn = null;
          grow = 0;
          b.getWorldPosition(from);
          books.forEach((o) => (o.visible = o !== b));
          BK.visible = true;
          settle();
          setHint('Tap a page to open the PPT');
        }
        return;
      }
      const sf = faces[at];
      const h = cast(e, [sf.mesh]);
      if (!h) return;
      const x = h.uv.x * sf.c.width;
      const y = (1 - h.uv.y) * sf.c.height;
      const z = sf.hits.find(
        (r) => x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]
      );
      if (z) {
        z[4]();
        paint(at);
      }
    }

    const onPointerDown = (e) => {
      drag = e.clientX;
      moved = 0;
    };
    const onPointerMove = (e) => {
      if (drag !== null) {
        const d = e.clientX - drag;
        drag = e.clientX;
        moved += Math.abs(d);
        if (!at) yaw = Math.max(-0.7, Math.min(0.7, yaw - d * 0.005));
      }
      hover = at ? null : objAt(e);
      cv.style.cursor = hover || at ? 'pointer' : 'grab';
    };
    const onPointerUp = (e) => {
      drag = null;
      if (moved < 8) tap(e);
    };
    const onPointerCancel = () => {
      drag = null;
    };

    cv.addEventListener('pointerdown', onPointerDown);
    cv.addEventListener('pointermove', onPointerMove);
    cv.addEventListener('pointerup', onPointerUp);
    cv.addEventListener('pointercancel', onPointerCancel);

    const look = new THREE.Vector3(0, 2.4, -2);
    const goal = new THREE.Vector3();
    const aim = new THREE.Vector3();
    const v = new THREE.Vector3();
    cam.position.set(0, 9, 24);

    const tagOffsets = {
      video: 2.2,
      design: 4.3,
      photo: 3.4,
      web: 1.1,
      social: 1.3,
      games: 4.2,
      ads: 1.3,
    };

    let rafId = 0;
    const renderLoop = (ms) => {
      rafId = requestAnimationFrame(renderLoop);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (
        cv.width !== Math.floor(w * R.getPixelRatio()) ||
        cv.height !== Math.floor(h * R.getPixelRatio())
      ) {
        R.setSize(w, h, false);
        cam.aspect = w / h;
        cam.updateProjectionMatrix();
      }

      const t = ms / 1000;
      const tan = Math.tan((cam.fov * Math.PI) / 360);
      const fit = (fw, fh) =>
        Math.max(fh / 2 / tan, fw / 2 / tan / cam.aspect) * 1.18;

      if (at && at !== 'design') {
        const sf = faces[at];
        if (at === 'video' || at === 'photo') paint(at, t);
        sf.mesh.getWorldPosition(aim);
        goal.set(aim.x, aim.y, aim.z + fit(sf.w, sf.h));
      } else if (book) {
        aim.copy(BK.position);
        goal.set(aim.x, aim.y, aim.z + fit(2.95, 2.1));
      } else if (at) {
        aim.set(-5.2, 2.07, -3);
        goal.set(-5.2, 2.3, -3 + fit(2.4, 2));
      } else {
        const d = Math.max(12, 17 / cam.aspect);
        aim.set(0, 2.4, -2);
        goal.set(Math.sin(yaw) * d, 4.6, -2 + Math.cos(yaw) * d);
      }

      const sp = still ? 1 : 0.07;
      cam.position.lerp(goal, sp);
      look.lerp(aim, sp);
      cam.lookAt(look);

      if (book) {
        grow += (1 - grow) * (still ? 1 : 0.07);
        BK.position.set(-4.4, 2.7, 0.4);
        const end = BK.position.clone();
        BK.position.lerpVectors(from, end, grow);
        BK.scale.setScalar(0.3 + 0.7 * grow);
        aim.copy(end);
        if (turn) {
          turn.t = Math.min(1, turn.t + (still ? 1 : 0.03));
          const e = turn.t * turn.t * (3 - 2 * turn.t);
          leaf.rotation.y = -Math.PI * (turn.d > 0 ? e : 1 - e);
          if (turn.t === 1) {
            spread += turn.d;
            turn = null;
            settle();
          }
        }
      }

      Object.entries(spots).forEach(([n, o]) =>
        o.scale.setScalar(hover === n && !at ? 1.08 : 1)
      );

      R.render(sc, cam);
      if (book) BK.position.set(-4.4, 2.7, 0.4);

      Object.keys(spots).forEach((n) => {
        const b = tagRefs.current[n];
        if (!b) return;
        spots[n].getWorldPosition(v);
        v.y += tagOffsets[n];
        v.project(cam);
        b.style.display = at || v.z > 1 ? 'none' : '';
        b.style.transform = `translate(${Math.max(
          4,
          Math.min(
            w - b.offsetWidth - 4,
            ((v.x + 1) / 2) * w - b.offsetWidth / 2
          )
        )}px,${((1 - v.y) / 2) * h - 14}px)`;
      });
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      stopVideo();
      cancelAnimationFrame(rafId);
      cv.removeEventListener('pointerdown', onPointerDown);
      cv.removeEventListener('pointermove', onPointerMove);
      cv.removeEventListener('pointerup', onPointerUp);
      cv.removeEventListener('pointercancel', onPointerCancel);
      R.dispose();
    };
  }, [isOpen, still]);

  return (
    <div id="gallery" className={isOpen ? 'open' : ''}>
      <canvas id="room" ref={roomCanvasRef} aria-label="My 3D studio" />
      <div id="tags">
        {Object.entries(WORK).map(([k, [title, emoji]], idx) => (
          <button
            key={k}
            className="tag"
            ref={(el) => {
              tagRefs.current[k] = el;
            }}
            style={
              webglFailed
                ? { top: `${90 + idx * 46}px`, left: '6vw' }
                : activeKey
                  ? { display: 'none' }
                  : undefined
            }
          >
            {webglFailed ? title : `${emoji} ${title}`}
          </button>
        ))}
      </div>
      <div id="gtop">
        <a href="#start">← Website</a>
        <b>My studio</b>
        <span id="hint">{hint}</span>
      </div>
      <div id="dock">
        {canLeave && (
          <button
            id="leave"
            onClick={() => leaveHandlerRef.current?.(false)}
          >
            Back to room
          </button>
        )}
        {projectUrl && (
          <a
            id="open"
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open project ↗
          </a>
        )}
      </div>
    </div>
  );
}
