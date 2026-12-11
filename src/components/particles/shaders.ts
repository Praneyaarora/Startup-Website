/**
 * GLSL for the particle engine. Points and connection lines share the same position
 * function so lines stay attached to their nodes through drift, morphs and cursor fields.
 */
const common = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uDrift;
  uniform float uWave;
  uniform vec3  uMouse;
  uniform vec3  uMouseVel;
  uniform float uMouseStrength;
  uniform float uMouseRadius;

  attribute vec3  aB;
  attribute vec3  aE;
  attribute float aFlow;
  attribute float aRand;

  float vFlowT;

  vec3 basePos() {
    float t = aFlow > 0.0 ? fract(uTime * aFlow + aRand) : 0.0;
    vFlowT = t;
    vec3 pA = mix(position, aE, t);
    float ph = aRand * 6.2831;
    vec3 drift = vec3(
      sin(uTime * 0.31 + ph * 3.1),
      cos(uTime * 0.27 + ph * 2.3),
      sin(uTime * 0.23 + ph * 1.7)
    ) * uDrift * (0.35 + aRand * 0.65);
    pA += drift;
    if (uWave > 0.0) {
      pA.y += (sin(pA.x * 0.75 + uTime * 0.55) * 0.22 + cos(pA.z * 1.3 + pA.x * 0.25 + uTime * 0.4) * 0.12) * uWave;
    }
    // staggered, organic morph — each particle departs at a slightly different moment
    float start = aRand * 0.4;
    float m = smoothstep(start, start + 0.6, uMorph);
    vec3 pB = aB + drift * 0.6;
    return mix(pA, pB, m);
  }

  // Cursor field in world space: a soft radial push plus a gentle drag along the
  // cursor's velocity. Pure function of the (smoothed) cursor state, so particles
  // always ease back to rest when the cursor moves away.
  vec3 interact(vec3 w, out float infl) {
    vec2 d = w.xy - uMouse.xy;
    float dist = length(d);
    float f = 1.0 - smoothstep(0.0, uMouseRadius, dist);
    f *= f;
    infl = f * uMouseStrength;
    vec2 dir = dist > 1e-4 ? d / dist : vec2(0.0);
    w.xy += dir * f * uMouseRadius * 0.34 * uMouseStrength;
    w.xy += uMouseVel.xy * f * 0.08 * uMouseStrength;
    w.z  += f * 0.35 * uMouseStrength;
    return w;
  }

  vec3 palette(float t) {
    vec3 c0 = vec3(0.45, 0.14, 0.08); // warm oxblood
    vec3 c1 = vec3(0.75, 0.45, 0.16); // burnt ochre
    vec3 c2 = vec3(0.894, 0.710, 0.235); // #E4B53C mustard gold
    vec3 c3 = vec3(0.949, 0.867, 0.573); // #F2DD92 butter cream
    t = clamp(t, 0.0, 1.0) * 3.0;
    if (t < 1.0) return mix(c0, c1, t);
    if (t < 2.0) return mix(c1, c2, t - 1.0);
    return mix(c2, c3, t - 2.0);
  }
`;

export const pointsVertex = /* glsl */ `
  ${common}
  uniform float uPixelRatio;
  uniform float uSizeScale;
  uniform float uRefDist;
  uniform float uOpacity;
  uniform float uNear;
  uniform float uFar;
  attribute float aSize;
  attribute float aTone;
  varying vec3  vColor;
  varying float vAlpha;
  varying float vPx;

  void main() {
    vec3 p = basePos();
    vec4 world = modelMatrix * vec4(p, 1.0);
    float infl;
    world.xyz = interact(world.xyz, infl);
    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;

    float depth = -mv.z;
    float px = aSize * uSizeScale * uPixelRatio * (uRefDist / depth);
    // keep sub-pixel particles crisp: clamp the sprite to ~1.6 device px and fade instead
    float minPx = 1.6 * uPixelRatio;
    float fade = clamp(px / minPx, 0.0, 1.0);
    px = max(px, minPx);
    gl_PointSize = px;
    vPx = px;

    float depthFade = mix(1.0, 0.28, smoothstep(uNear, uFar, depth));
    float flowFade = aFlow > 0.0 ? sin(vFlowT * 3.14159) : 1.0;
    flowFade = mix(flowFade, 1.0, smoothstep(0.0, 0.6, uMorph));
    vAlpha = uOpacity * fade * depthFade * flowFade;
    vColor = mix(palette(aTone), vec3(0.98, 0.92, 0.68), infl * 0.55);
  }
`;

export const pointsFragment = /* glsl */ `
  precision highp float;
  varying vec3  vColor;
  varying float vAlpha;
  varying float vPx;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    // analytic anti-aliased disc: a ~1px edge regardless of sprite size → sharp, no halo
    float aa = 1.0 / vPx;
    float disc = 1.0 - smoothstep(0.5 - aa * 1.25, 0.5, d);
    if (disc <= 0.001) discard;
    float shade = 1.0;
    if (vPx > 5.0) {
      // subtle spherical lighting on larger nodes (light from upper-left-front)
      vec3 n = vec3(c * 2.0, sqrt(max(0.0, 1.0 - 4.0 * d * d)));
      shade = 0.7 + 0.42 * max(dot(n, normalize(vec3(-0.45, 0.55, 0.7))), 0.0);
    }
    gl_FragColor = vec4(vColor * shade, disc * vAlpha);
  }
`;

export const linesVertex = /* glsl */ `
  ${common}
  uniform float uNear;
  uniform float uFar;
  varying float vAlpha;
  varying float vInfl;
  void main() {
    vec3 p = basePos();
    vec4 world = modelMatrix * vec4(p, 1.0);
    float infl;
    world.xyz = interact(world.xyz, infl);
    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    vAlpha = mix(1.0, 0.25, smoothstep(uNear, uFar, -mv.z));
    vInfl = infl;
  }
`;

export const linesFragment = /* glsl */ `
  precision highp float;
  uniform float uLineOpacity;
  uniform float uMorph;
  varying float vAlpha;
  varying float vInfl;
  void main() {
    vec3 col = mix(vec3(0.55, 0.24, 0.12), vec3(0.949, 0.867, 0.573), 0.35 + vInfl * 0.65);
    float a = uLineOpacity * vAlpha * (1.0 - smoothstep(0.0, 0.45, uMorph)) * (1.0 + vInfl * 1.2);
    gl_FragColor = vec4(col, a);
  }
`;
