import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  SCENE_IDS,
  SECTIONS,
  SPLAT_ORDER,
  SUBTITLES,
} from '../data/portfolioData';

export function StoryCanvas({
  goalRef,
  isGalleryOpen,
  still,
  subRef,
  tcRef,
  tapeRef,
}) {
  const canvasRef = useRef(null);
  const galleryOpenRef = useRef(isGalleryOpen);
  galleryOpenRef.current = isGalleryOpen;

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;

    let R;
    try {
      R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    } catch {
      return;
    }

    const N = SECTIONS.length;
    R.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    R.outputColorSpace = THREE.SRGBColorSpace;

    const sc = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
    sc.fog = new THREE.Fog(0xd9dee3, 12, 48);

    const t = document.createElement('canvas');
    t.width = 512;
    t.height = 256;
    const x = t.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 256);
    ['#ffffff', '#bcd6ee', '#56708c', '#141c28', '#c9d3dc'].forEach((c, i) =>
      g.addColorStop(i / 4, c)
    );
    x.fillStyle = g;
    x.fillRect(0, 0, 512, 256);
    x.fillStyle = '#fff';
    for (let i = 0; i < 6; i++) {
      x.fillRect(i * 90 + 20, 40 + (i % 3) * 25, 24, 90);
    }
    const env = new THREE.CanvasTexture(t);
    env.mapping = THREE.EquirectangularReflectionMapping;
    env.colorSpace = THREE.SRGBColorSpace;

    const mat = (o) =>
      new THREE.MeshStandardMaterial(
        Object.assign(
          { envMap: env, metalness: 0.9, roughness: 0.12, flatShading: true },
          o
        )
      );
    const ice = mat({ color: 0xdcefff, transparent: true, opacity: 0.82 });
    const chrome = mat({ flatShading: false, metalness: 1 });
    const dark = mat({
      color: 0x5b7490,
      roughness: 0.25,
      transparent: true,
      opacity: 0.75,
    });

    const spin = [];
    const mesh = (geo, mt, grp, px = 0, py = 0, pz = 0) => {
      const o = new THREE.Mesh(geo, mt);
      o.position.set(px, py, pz);
      grp.add(o);
      spin.push(o);
      return o;
    };
    const box = (a, b, c) => new THREE.BoxGeometry(a, b, c);
    const ico = (r) => new THREE.IcosahedronGeometry(r, 0);
    const ring = (n, r, f) => {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        f(Math.cos(a) * r, Math.sin(a) * r, i, a);
      }
    };

    const make = [
      (grp) => {
        mesh(ico(2), ice, grp);
        ring(14, 3.4, (a, b, i) =>
          mesh(ico(0.2 + (i % 3) * 0.18), ice, grp, a, b, Math.sin(i) * 2)
        );
      },
      (grp) => {
        for (let i = 0; i < 5; i++) {
          mesh(
            box(3.2, 2, 0.12),
            i % 2 ? dark : ice,
            grp,
            (i - 2) * 0.7,
            (i - 2) * 0.5,
            (i - 2) * -1.3
          );
        }
      },
      (grp) => {
        for (let i = 0; i < 27; i++) {
          mesh(
            box(0.85, 0.85, 0.85),
            i % 4 ? ice : dark,
            grp,
            ((i % 3) - 1) * 1.25,
            (((i / 3) | 0) % 3 - 1) * 1.25,
            ((i / 9) | 0 - 1) * 1.25
          );
        }
      },
      (grp) => {
        mesh(new THREE.TorusKnotGeometry(1.7, 0.5, 200, 32), chrome, grp);
      },
      (grp) => {
        ring(20, 3, (a, b, i, an) => {
          const o = mesh(box(0.75, 1.1, 0.1), i % 2 ? dark : ice, grp, a, 0, b);
          o.userData.fix = 1;
          o.rotation.y = -an + Math.PI / 2;
        });
        mesh(new THREE.SphereGeometry(1.2, 48, 32), chrome, grp);
      },
      (grp) => {
        [1, 1.8, 2.6].forEach((r) =>
          mesh(new THREE.TorusGeometry(r, 0.14, 16, 90), chrome, grp)
        );
        for (let i = 0; i < 9; i++) {
          mesh(
            box(0.3, 0.5 + i * 0.3, 0.3),
            ice,
            grp,
            i * 0.45 - 1.8,
            -3.6 + i * 0.15,
            0
          );
        }
      },
      (grp) => {
        for (let i = 0; i < 14; i++) {
          const o = mesh(
            box(3, 1.8, 0.08),
            i % 3 ? ice : dark,
            grp,
            Math.sin(i * 0.9) * 2.6,
            (i - 7) * 0.55,
            Math.cos(i * 0.9) * 2.6
          );
          o.rotation.y = i * 0.9;
        }
      },
      (grp) => {
        for (let i = 0; i < 5; i++) {
          mesh(
            ico(0.6 + i * 0.12),
            i % 2 ? chrome : ice,
            grp,
            (i - 2) * 1.7,
            Math.sin(i * 1.5),
            0
          );
        }
      },
      (grp) => {
        mesh(new THREE.TorusGeometry(3, 0.35, 6, 6), ice, grp);
        mesh(ico(1.3), chrome, grp);
      },
    ];

    const groups = SECTIONS.map((p) => {
      const grp = new THREE.Group();
      const f = make[SCENE_IDS.indexOf(p.id)];
      if (f) {
        const c = new THREE.Group();
        f(c);
        c.scale.setScalar(0.55);
        grp.add(c);
      }
      sc.add(grp);
      return grp;
    });

    // Procedural Gaussian splats that morph from chapter to chapter
    const C = window.innerWidth > 700 ? 16000 : 7000;
    const rnd = () => Math.random() - 0.5;
    const TAU = Math.PI * 2;
    const SH = [
      () => [rnd() * 14, rnd() * 9, rnd() * 9],
      (i, a) => {
        const y = 1 - 2 * a;
        const r = Math.sqrt(1 - y * y);
        const p = i * 2.39996;
        return [r * Math.cos(p) * 3.4, y * 3.4, r * Math.sin(p) * 3.4];
      },
      (i) =>
        i % 5
          ? [rnd() * 8, rnd() * 5, rnd() * 0.2]
          : [rnd() * 8, 2.7 + rnd() * 0.5, 0.3],
      (i) => {
        const p = [rnd() * 5, rnd() * 5, rnd() * 5];
        p[i % 3] = i % 2 ? 2.5 : -2.5;
        return p;
      },
      (i, a) => {
        const tm = a * TAU * 5;
        const o = i % 2 ? Math.PI : 0;
        return [
          Math.cos(tm + o) * 2.4 + rnd() * 0.5,
          a * 9 - 4.5,
          Math.sin(tm + o) * 2.4 + rnd() * 0.5,
        ];
      },
      (i, a) => {
        const k = i % 3;
        const tm = a * TAU * 97;
        const r =
          k === 0
            ? 3.6 + rnd() * 0.3
            : k === 1
              ? 1 + rnd() * 0.3
              : 1 + Math.random() * 2.6;
        const an =
          k === 2
            ? (Math.floor(Math.random() * 6) * TAU) / 6 + rnd() * 0.15
            : tm;
        return [Math.cos(an) * r, Math.sin(an) * r, rnd() * 0.6];
      },
      (i) => {
        const b = i % 7;
        return [b - 3 + rnd() * 0.6, Math.random() * (1 + b * 0.9) - 3.5, rnd() * 0.6];
      },
      (i, a) => {
        const r = Math.sqrt(a) * 5.5;
        const tm = ((i % 3) * TAU) / 3 + r * 1.1 + rnd() * 0.7;
        return [Math.cos(tm) * r, rnd() * (1.2 - a), Math.sin(tm) * r];
      },
      (i, a) => {
        const tm = a * TAU * 61;
        const k = 0.22 * Math.sqrt(Math.random());
        const hx = 16 * Math.sin(tm) ** 3;
        const hy =
          13 * Math.cos(tm) -
          5 * Math.cos(2 * tm) -
          2 * Math.cos(3 * tm) -
          Math.cos(4 * tm);
        return [hx * k, hy * k, rnd() * 1.2];
      },
      () => {
        const px = rnd() * 11;
        const pz = rnd() * 8;
        return [px, Math.sin(px * 1.3) + Math.cos(pz * 1.6) - 1, pz];
      },
    ];

    const clouds = SH.map((f) => {
      const a = new Float32Array(C * 3);
      for (let i = 0; i < C; i++) a.set(f(i, i / C), i * 3);
      return a;
    });

    const sg = new THREE.BufferGeometry();
    const col = new Float32Array(C * 3);
    const rv = new Float32Array(C * 3);
    const tint = new THREE.Color();
    for (let i = 0; i < C; i++) {
      tint.setHSL(
        Math.random() < 0.12 ? 0.07 : 0.55 + Math.random() * 0.1,
        0.75,
        0.25 + Math.random() * 0.45
      );
      col.set([tint.r, tint.g, tint.b], i * 3);
      rv.set([Math.random(), Math.random() * TAU, Math.random()], i * 3);
    }

    const A = new THREE.BufferAttribute(clouds[0].slice(), 3);
    const B = new THREE.BufferAttribute(clouds[1].slice(), 3);
    sg.setAttribute('position', A);
    sg.setAttribute('to', B);
    sg.setAttribute('col', new THREE.BufferAttribute(col, 3));
    sg.setAttribute('r', new THREE.BufferAttribute(rv, 3));

    const S = { mx: { value: 0 }, t: { value: 0 }, h: { value: 800 } };
    const splat = new THREE.Points(
      sg,
      new THREE.ShaderMaterial({
        uniforms: S,
        transparent: true,
        depthWrite: false,
        vertexShader: `attribute vec3 to,col,r;uniform float mx,t,h;varying vec3 c;varying float an,st;
void main(){float k=smoothstep(0.,1.,clamp(mx*1.6-r.x*.6,0.,1.));vec3 p=mix(position,to,k);
float w=sin(k*3.14159);p+=w*3.*vec3(sin(p.y*.9+t+r.y),cos(p.z*.8+t),sin(p.x*.7-t+r.y));
p+=.06*vec3(sin(t*2.+r.y),cos(t*1.7+r.y),sin(t+r.y));
vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(64.,h*(.07+r.z*.13)/-v.z);
c=col;an=r.y+t*.2+w*3.;st=2.+r.z*3.+w*5.;}`,
        fragmentShader: `varying vec3 c;varying float an,st;
void main(){vec2 p=gl_PointCoord-.5;p=mat2(cos(an),-sin(an),sin(an),cos(an))*p;p.y*=st;float g=exp(-dot(p,p)*18.);if(g<.03)discard;gl_FragColor=vec4(c,g*.85);}`,
      })
    );
    splat.frustumCulled = false;
    sc.add(splat);

    let seg = -1;
    const pts = new Float32Array(4500);
    for (let i = 0; i < 4500; i += 3) {
      pts[i] = (Math.random() - 0.5) * 40;
      pts[i + 1] = (Math.random() - 0.5) * 26;
      pts[i + 2] = 15 - Math.random() * (N * 22 + 15);
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    const snow = new THREE.PointsMaterial({ size: 0.07, color: 0xffffff });
    sc.add(new THREE.Points(pg, snow));

    const rt = new THREE.WebGLRenderTarget(2, 2);
    rt.texture.colorSpace = THREE.SRGBColorSpace;
    const U = {
      tex: { value: rt.texture },
      v: { value: 0 },
      t: { value: 0 },
      d: { value: new THREE.Vector2(1, 0) },
    };
    const post = new THREE.Scene();
    const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    post.add(
      new THREE.Mesh(
        new THREE.PlaneGeometry(2, 2),
        new THREE.ShaderMaterial({
          uniforms: U,
          vertexShader:
            'varying vec2 u;void main(){u=uv;gl_Position=vec4(position,1.);}',
          fragmentShader: `uniform sampler2D tex;uniform float v,t;uniform vec2 d;varying vec2 u;
void main(){vec2 p=u;float row=floor(p.y*24.);
p.x+=step(.86,fract(sin(row*91.7+floor(t*12.))*437.5))*v*.05;
vec2 z=(p-.5)*v*.14+d*v*.05;vec3 c=vec3(0.);
for(int i=0;i<10;i++){vec2 q=p-z*float(i)/10.;
c+=vec3(texture2D(tex,q+vec2(v*.012,0.)).r,texture2D(tex,q).g,texture2D(tex,q-vec2(v*.012,0.)).b);}
c/=10.;
vec3 glow=vec3(0.);for(int i=-6;i<=6;i++){vec3 q=texture2D(tex,p+vec2(float(i)*.014,0.)).rgb;glow+=max(q-.82,0.)*(1.-abs(float(i))/7.);}
c+=glow*vec3(.25,.5,.9)*.45;
c+=vec3(1.,.5,.25)*v*.3*smoothstep(.8,0.,distance(u,vec2(fract(t*.15),.85)));c*=1.-.35*dot(u-.5,u-.5);
c+=(fract(sin(dot(u+fract(t),vec2(12.9,78.2)))*43758.5)-.5)*.045;
gl_FragColor=vec4(c,1.);}`,
        })
      )
    );

    let vel = 0;
    let cur = 0;
    let path;
    let look;
    let mx = 0;
    let my = 0;

    function size() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const wide = w > 700;
      R.setSize(w, h, false);
      const pr = R.getPixelRatio();
      S.h.value = h * pr;
      rt.setSize(w * pr, h * pr);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      const a = [];
      const b = [];
      groups.forEach((grp, i) => {
        const side = i % 2 ? -1 : 1;
        const y = Math.sin(i * 1.7) * 2;
        grp.position.set(wide ? side * 3.4 : 0, y + (wide ? 0 : 2), -i * 22);
        grp.scale.setScalar(wide ? 1 : 0.62);
        a.push(new THREE.Vector3(side * -1.2, y + Math.cos(i) * 1.2, -i * 22 + 12));
        b.push(new THREE.Vector3(0, y, -i * 22));
      });
      path = new THREE.CatmullRomCurve3(a);
      look = new THREE.CatmullRomCurve3(b);
    }

    const onPointerMove = (e) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };

    window.addEventListener('resize', size);
    window.addEventListener('pointermove', onPointerMove);
    size();

    R.setAnimationLoop((ms) => {
      if (galleryOpenRef.current) return;
      const s = still ? 0 : ms / 1000;
      const goal = goalRef.current;
      cur += (goal - cur) * (still ? 1 : 0.06);
      const i = Math.floor(cur);
      const f = cur - i;
      const u = (i + f * f * (3 - 2 * f)) / (N - 1);

      path.getPoint(u, cam.position);
      cam.position.x += mx * 2;
      cam.position.y -= my * 1.5;

      const q = Math.sin(f * Math.PI);
      const k = i % 8;
      let roll = 0;
      let fov = 45;
      if (k === 0) {
        cam.position.x += q * 9;
        cam.position.z -= q * 3;
      } else if (k === 1) {
        cam.position.y += q * 9;
      } else if (k === 2) {
        fov += q * 38;
        cam.position.z -= q * 4;
      } else if (k === 3) {
        cam.position.x -= q * 11;
        roll = q * 0.35;
      } else if (k === 4) {
        cam.position.y -= q * 8;
        roll = -q * 0.2;
      } else if (k === 5) {
        const an = f * Math.PI * 2;
        cam.position.x += Math.sin(an) * 5;
        cam.position.y += (1 - Math.cos(an)) * 2.5;
      } else if (k === 6) {
        roll = f * f * (3 - 2 * f) * Math.PI * 2;
      } else {
        fov -= q * 18;
        cam.position.x += q * 6;
        cam.position.y += q * 4;
      }

      cam.fov = fov;
      cam.updateProjectionMatrix();
      cam.lookAt(look.getPoint(u));
      cam.rotateZ(roll);

      vel += ((still ? 0 : Math.min(1, Math.abs(goal - cur) * 2.2)) - vel) * 0.15;
      U.v.value = vel;
      U.t.value = s;
      U.d.value.set(k % 2 ? 0 : 1, k % 2 ? 1 : 0);

      document.documentElement.style.setProperty(
        '--cut',
        still ? 0 : q.toFixed(3)
      );

      if (seg !== i) {
        seg = i;
        A.array.set(clouds[SPLAT_ORDER[i]]);
        B.array.set(clouds[SPLAT_ORDER[Math.min(i + 1, N - 1)]]);
        A.needsUpdate = B.needsUpdate = true;
      }

      S.mx.value = f;
      S.t.value = s;
      splat.position.copy(look.getPoint(u));
      splat.rotation.y =
        Math.sin(s * 0.2) * 0.5 +
        f * (i % 2 ? 1 : -1) * Math.sin(f * Math.PI);
      splat.scale.setScalar(window.innerWidth > 700 ? 1 : 0.55);

      const line = SUBTITLES[Math.round(cur)];
      if (subRef.current && subRef.current.textContent !== line) {
        subRef.current.textContent = line;
        if (!still && subRef.current.animate) {
          subRef.current.animate(
            [
              { opacity: 0, filter: 'blur(8px)', letterSpacing: '.2em' },
              { opacity: 1, filter: 'none', letterSpacing: '0' },
            ],
            900
          );
        }
      }

      const frames = Math.floor(cur * 240);
      if (tcRef.current) {
        tcRef.current.textContent = `SCENE ${i + 1}/${N}  00:${String(
          (frames / 24) | 0
        ).padStart(2, '0')}:${String(frames % 24).padStart(2, '0')}`;
      }

      if (tapeRef.current) {
        tapeRef.current.textContent = (
          SECTIONS[Math.round(cur)].id + ' / '
        ).repeat(8);
        tapeRef.current.style.transform = `translateX(${
          -((cur * 200) % 600)
        }px) skewX(${-vel * 30}deg)`;
      }

      groups.forEach((grp, idx) => {
        grp.rotation.set(Math.sin(s * 0.3 + idx) * 0.15, s * 0.18 + idx, 0);
        const near = Math.min(
          1,
          Math.max(0, (cam.position.distanceTo(grp.position) - 7.5) / 3.5)
        );
        grp.visible = near > 0;
        grp.scale.setScalar((window.innerWidth > 700 ? 1 : 0.62) * near);
      });

      spin.forEach((o, idx) => {
        if (!o.userData.fix && o.geometry.type === 'IcosahedronGeometry') {
          o.rotation.x = o.rotation.y = s * 0.3 + idx;
        }
      });

      const bg = getComputedStyle(document.body).backgroundColor;
      sc.fog.color.setStyle(bg);
      snow.color.set(bg.startsWith('rgb(12') ? 0x9fb6d0 : 0xffffff);
      sc.background = sc.background || new THREE.Color();
      sc.background.setStyle(bg);

      R.setRenderTarget(rt);
      R.render(sc, cam);
      R.setRenderTarget(null);
      R.render(post, flat);
    });

    return () => {
      R.setAnimationLoop(null);
      window.removeEventListener('resize', size);
      window.removeEventListener('pointermove', onPointerMove);
      rt.dispose();
      R.dispose();
    };
  }, [goalRef, still, subRef, tcRef, tapeRef]);

  return <canvas id="c" ref={canvasRef} aria-hidden="true" />;
}
