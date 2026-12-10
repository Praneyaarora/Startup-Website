import * as THREE from 'three';
import { buildFormation, type Formation, type FormationName } from './formations';
import { pointsVertex, pointsFragment, linesVertex, linesFragment } from './shaders';

export type EngineOptions = {
  formation: FormationName;
  density: number; // 0..1 — scales particle counts only, never sharpness
  interactive: boolean;
  reducedMotion: boolean;
  opacity?: number;
  lineOpacity?: number;
  /** World-space horizontal offset of the formation on wide screens. */
  offsetX?: number;
  cameraZ?: number;
  rotation?: [number, number, number];
  drift?: number;
  wave?: number;
  mouseRadius?: number;
  /** On portrait screens, lift the formation by this fraction of the visible height. */
  narrowLift?: number;
};

/**
 * Framework-agnostic WebGL particle renderer.
 * - Single draw call for points (BufferGeometry + ShaderMaterial), one for lines.
 * - All animation (flow, drift, morph, cursor field) is computed on the GPU.
 * - Only renders while visible; fully disposes GPU resources on destroy().
 * No bloom/post-processing: sharpness comes from analytic anti-aliased sprites.
 */
export class ParticleEngine {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private group = new THREE.Group();
  private points: THREE.Points;
  private lines: THREE.LineSegments | null = null;
  private uniforms: Record<string, THREE.IUniform>;
  private raf = 0;
  private running = false;
  private visible = true;
  private lastFrame = 0;
  private frame = 0;
  private time = 0;
  private morphTarget = 0;
  private shiftTarget = 0;
  private shift = 0;
  private baseY = 0;
  private mouseTarget = new THREE.Vector3(999, 999, 0);
  private mouseInside = false;
  private lastMouse = new THREE.Vector3(999, 999, 0);
  private pointerNdc = new THREE.Vector2(0, 0);
  private parallax = new THREE.Vector2(0, 0);
  private raycaster = new THREE.Raycaster();
  private plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  private ro: ResizeObserver;
  private io: IntersectionObserver;
  private disposed = false;
  private baseRotation: THREE.Euler;
  private opts: Required<EngineOptions>;

  constructor(
    private container: HTMLElement,
    options: EngineOptions,
  ) {
    this.opts = {
      opacity: 1,
      lineOpacity: 0.22,
      offsetX: 0,
      cameraZ: 10,
      rotation: [0, 0, 0],
      drift: 0.035,
      wave: 0,
      mouseRadius: 1.6,
      narrowLift: 0,
      ...options,
    };
    const dpr = Math.min(window.devicePixelRatio || 1, options.density < 0.5 ? 1.5 : 2);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(dpr);
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(this.renderer.domElement);

    this.camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    this.camera.position.set(0, 0, this.opts.cameraZ);
    this.baseRotation = new THREE.Euler(...this.opts.rotation);
    this.group.rotation.copy(this.baseRotation);
    this.scene.add(this.group);

    const f = buildFormation(this.opts.formation, this.opts.density);
    this.uniforms = {
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uDrift: { value: this.opts.reducedMotion ? 0 : this.opts.drift },
      uWave: { value: this.opts.wave },
      uMouse: { value: new THREE.Vector3(999, 999, 0) },
      uMouseVel: { value: new THREE.Vector3() },
      uMouseStrength: { value: 0 },
      uMouseRadius: { value: this.opts.mouseRadius },
      uPixelRatio: { value: dpr },
      uSizeScale: { value: 1 },
      uRefDist: { value: this.opts.cameraZ },
      uOpacity: { value: this.opts.opacity },
      uLineOpacity: { value: this.opts.lineOpacity },
      uNear: { value: this.opts.cameraZ - 3 },
      uFar: { value: this.opts.cameraZ + 7 },
    };
    this.points = this.makePoints(f);
    this.group.add(this.points);
    if (f.edges.length) {
      this.lines = this.makeLines(f);
      this.group.add(this.lines);
    }

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(container);
    this.resize();

    this.io = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      this.updateRunning();
    });
    this.io.observe(container);
    document.addEventListener('visibilitychange', this.updateRunning);
    if (this.opts.interactive) window.addEventListener('pointermove', this.onPointer, { passive: true });

    if (this.opts.reducedMotion) {
      this.uniforms.uTime.value = 12.0;
      this.render();
    } else {
      this.updateRunning();
    }
  }

  private makePoints(f: Formation) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(f.a, 3));
    g.setAttribute('aB', new THREE.BufferAttribute(f.b, 3));
    g.setAttribute('aE', new THREE.BufferAttribute(f.e, 3));
    g.setAttribute('aFlow', new THREE.BufferAttribute(f.flow, 1));
    g.setAttribute('aSize', new THREE.BufferAttribute(f.size, 1));
    g.setAttribute('aTone', new THREE.BufferAttribute(f.tone, 1));
    g.setAttribute('aRand', new THREE.BufferAttribute(f.rand, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 50);
    const m = new THREE.ShaderMaterial({
      vertexShader: pointsVertex,
      fragmentShader: pointsFragment,
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const p = new THREE.Points(g, m);
    p.frustumCulled = false;
    return p;
  }

  private makeLines(f: Formation) {
    const n = f.edges.length;
    const take = (src: Float32Array, stride: number) => {
      const out = new Float32Array(n * stride);
      f.edges.forEach((idx, i) => {
        for (let s = 0; s < stride; s++) out[i * stride + s] = src[idx * stride + s];
      });
      return out;
    };
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(take(f.a, 3), 3));
    g.setAttribute('aB', new THREE.BufferAttribute(take(f.b, 3), 3));
    g.setAttribute('aE', new THREE.BufferAttribute(take(f.a, 3), 3));
    g.setAttribute('aFlow', new THREE.BufferAttribute(new Float32Array(n), 1));
    g.setAttribute('aRand', new THREE.BufferAttribute(take(f.rand, 1), 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 50);
    const m = new THREE.ShaderMaterial({
      vertexShader: linesVertex,
      fragmentShader: linesFragment,
      uniforms: this.uniforms,
      transparent: true,
      depthWrite: false,
    });
    const l = new THREE.LineSegments(g, m);
    l.frustumCulled = false;
    return l;
  }

  private onPointer = (e: PointerEvent) => {
    const r = this.container.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    this.mouseInside = inside && e.pointerType === 'mouse';
    if (!this.mouseInside) return;
    this.pointerNdc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    this.raycaster.ray.intersectPlane(this.plane, this.mouseTarget);
  };

  private updateRunning = () => {
    const should = this.visible && !document.hidden && !this.opts.reducedMotion && !this.disposed;
    if (should && !this.running) {
      this.running = true;
      this.lastFrame = performance.now();
      this.raf = requestAnimationFrame(this.loop);
    } else if (!should && this.running) {
      this.running = false;
      cancelAnimationFrame(this.raf);
    }
  };

  private loop = (now: number) => {
    if (!this.running) return;
    const dt = Math.min(Math.max((now - this.lastFrame) / 1000, 0), 0.05);
    this.lastFrame = now;
    this.time += dt;
    const u = this.uniforms;
    u.uTime.value = this.time;

    // morph and view-shift ease toward their scroll targets
    u.uMorph.value += (this.morphTarget - u.uMorph.value) * (1 - Math.exp(-dt * 5));
    this.shift += (this.shiftTarget - this.shift) * (1 - Math.exp(-dt * 10));
    this.group.position.y = this.baseY - this.shift * this.worldPerPx();

    // cursor field: smoothed position, eased strength, damped velocity
    const k = 1 - Math.exp(-dt * 9);
    const mouse = u.uMouse.value as THREE.Vector3;
    if (this.opts.interactive) {
      if (mouse.x > 900) mouse.copy(this.mouseTarget);
      mouse.lerp(this.mouseTarget, k);
      const vel = u.uMouseVel.value as THREE.Vector3;
      const inst = mouse.clone().sub(this.lastMouse).divideScalar(Math.max(dt, 1e-3));
      if (this.lastMouse.x > 900) inst.set(0, 0, 0);
      inst.clampLength(0, 12);
      vel.lerp(inst, 1 - Math.exp(-dt * 6));
      this.lastMouse.copy(mouse);
      const targetStrength = this.mouseInside ? 1 : 0;
      u.uMouseStrength.value += (targetStrength - u.uMouseStrength.value) * (1 - Math.exp(-dt * 3));
      // camera parallax (interactive motion, very small)
      const px = this.mouseInside ? this.pointerNdc.x : 0;
      const py = this.mouseInside ? this.pointerNdc.y : 0;
      this.parallax.x += (px - this.parallax.x) * (1 - Math.exp(-dt * 2));
      this.parallax.y += (py - this.parallax.y) * (1 - Math.exp(-dt * 2));
    }

    // ambient motion: a slow breathing rotation around the base orientation
    this.group.rotation.set(
      this.baseRotation.x + Math.sin(this.time * 0.11) * 0.03 - this.parallax.y * 0.05,
      this.baseRotation.y + Math.sin(this.time * 0.08) * 0.09 + this.parallax.x * 0.08,
      this.baseRotation.z,
    );
    this.render();
    // lightweight QA hook (throttled): exposes the live cursor-field strength and morph
    if ((this.frame = (this.frame + 1) % 15) === 0) {
      this.container.dataset.field = (u.uMouseStrength.value as number).toFixed(2);
      this.container.dataset.morph = (u.uMorph.value as number).toFixed(2);
    }
    this.raf = requestAnimationFrame(this.loop);
  };

  private render() {
    this.renderer.render(this.scene, this.camera);
  }

  private resize() {
    const w = this.container.clientWidth || 1;
    const h = this.container.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.camera.aspect = w / h;
    // keep the formation framed on narrow screens by pulling the camera back
    const narrow = w / h < 1;
    this.camera.position.z = this.opts.cameraZ * (narrow ? Math.min(1.9, 1 / (w / h) ** 0.75) : 1);
    this.camera.updateProjectionMatrix();
    this.group.position.x = w / h > 1.25 ? this.opts.offsetX : 0;
    this.baseY = narrow ? this.opts.narrowLift * h * this.worldPerPx() : 0;
    this.group.position.y = this.baseY - this.shift * this.worldPerPx();
    this.uniforms.uSizeScale.value = Math.min(Math.max(h / 900, 0.75), 1.25);
    if (!this.running) this.render();
  }

  private worldPerPx() {
    const h = this.container.clientHeight || 1;
    return (2 * this.camera.position.z * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))) / h;
  }

  /**
   * 0..1 — morph between formation A and B (used by the hero on scroll).
   * `shiftPx` keeps the formation centred in the still-visible part of its section.
   */
  setMorph(v: number, shiftPx = 0) {
    this.morphTarget = Math.min(Math.max(v, 0), 1);
    this.shiftTarget = shiftPx;
    if (this.opts.reducedMotion) {
      this.uniforms.uMorph.value = this.morphTarget;
      this.shift = shiftPx;
      this.group.position.y = this.baseY - this.shift * this.worldPerPx();
      this.render();
    }
  }

  destroy() {
    this.disposed = true;
    this.running = false;
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.io.disconnect();
    document.removeEventListener('visibilitychange', this.updateRunning);
    window.removeEventListener('pointermove', this.onPointer);
    this.points.geometry.dispose();
    (this.points.material as THREE.Material).dispose();
    if (this.lines) {
      this.lines.geometry.dispose();
      (this.lines.material as THREE.Material).dispose();
    }
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.renderer.domElement.remove();
  }
}
