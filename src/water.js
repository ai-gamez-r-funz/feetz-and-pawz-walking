// The lake uses three.js' Water addon for its planar mirror, with our own surface shader on top
// (shore foam, depth tint, soft ripples). The brook is a ribbon that whitens where it runs steep.
import * as THREE from 'three';
import { Water } from 'three/addons/objects/Water.js';
import { brookPts, HALF, CELL } from './terrain.js';

export function buildWater(sky, terrainU, quality) {
  const group = new THREE.Group();
  const geo = new THREE.CircleGeometry(98, 72);
  const lake = new Water(geo, { textureWidth: quality.mirror || 16, textureHeight: quality.mirror || 16, clipBias: 0.02, fog: true });
  lake.rotation.x = -Math.PI / 2;
  const o = lake.material.uniforms;
  const common = { uZen: sky.u.uZen, uHor: sky.u.uHor, uSunC: sky.u.uSunC, uSun: sky.u.uSun, uNoise: sky.u.uNoise, uTime: sky.u.uTime, uStars: sky.u.uStars };
  const fogU = THREE.UniformsUtils.clone(THREE.UniformsLib.fog);
  lake.material = new THREE.ShaderMaterial({
    fog: true, transparent: true,
    uniforms: { ...fogU, ...common, mirrorSampler: o.mirrorSampler, textureMatrix: o.textureMatrix, uHeight: terrainU.uHeight, uMirror: { value: quality.mirror ? 1 : 0 } },
    vertexShader: /* glsl */`
      #include <fog_pars_vertex>
      uniform mat4 textureMatrix; varying vec4 vM; varying vec3 vW;
      void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vM = textureMatrix * w; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
      }`,
    fragmentShader: /* glsl */`
      #include <common>
      #include <fog_pars_fragment>
      uniform sampler2D mirrorSampler, uNoise; uniform highp sampler2D uHeight; uniform vec3 uZen,uHor,uSunC,uSun; uniform float uTime,uMirror,uStars; varying vec4 vM; varying vec3 vW;
      float hAt(vec2 p){ vec2 g = (p + ${HALF.toFixed(1)}) / ${CELL.toFixed(4)}; ivec2 i = ivec2(g); vec2 f = fract(g);
        return mix(mix(texelFetch(uHeight,i,0).r, texelFetch(uHeight,i+ivec2(1,0),0).r, f.x), mix(texelFetch(uHeight,i+ivec2(0,1),0).r, texelFetch(uHeight,i+ivec2(1,1),0).r, f.x), f.y); }
      vec2 rip(vec2 p){ vec2 e = vec2(0.004,0.0); float a = texture2D(uNoise,p).b; return vec2(texture2D(uNoise,p+e.xy).b-a, texture2D(uNoise,p+e.yx).b-a); }
      void main(){
        float depth = max(0.0, -hAt(vW.xz)), dist = distance(cameraPosition, vW);
        vec2 r = rip(vW.xz*0.035 + uTime*vec2(0.006,0.004)) + rip(vW.zx*0.081 - uTime*vec2(0.011,0.005))*0.7;
        r *= mix(1.0, 0.12, smoothstep(8.0, 80.0, dist));
        vec3 n = normalize(vec3(r.x*2.6, 1.0, r.y*2.6)), v = normalize(cameraPosition - vW);
        float fr = 0.03 + 0.97 * pow(1.0 - max(dot(n, v), 0.0), 4.2);
        vec3 rd = reflect(-v, n); rd.y = abs(rd.y);
        vec3 refl = mix(uHor, uZen, pow(clamp(rd.y,0.0,1.0), 0.55));
        if (uMirror > 0.5) refl = texture2D(mirrorSampler, vM.xy / vM.w + n.xz * vec2(0.55, 0.9) * 0.16).rgb;
        refl += uSunC * pow(max(dot(rd, uSun), 0.0), 420.0) * 7.0 * step(0.0, uSun.y);
        vec3 light = uHor * 0.55 + uZen * 0.35;
        vec3 body = mix(vec3(0.16,0.42,0.36), vec3(0.015,0.085,0.115), 1.0 - exp(-depth * 0.75)) * (light + 0.12);
        vec3 c = mix(body, refl, clamp(fr, 0.0, 0.92));
        float fn = texture2D(uNoise, vW.xz * 0.16 + uTime * 0.012).b;
        float wave = 0.5 + 0.5 * sin(depth * 16.0 - uTime * 1.3 + fn * 9.0);
        float foam = smoothstep(0.42, 0.0, depth) * smoothstep(0.45, 0.75, wave * 0.55 + fn * 0.6);
        c = mix(c, (uHor + uSunC * 0.35) * 0.95, foam * 0.75);
        gl_FragColor = vec4(c, clamp(smoothstep(0.0, 0.10, depth) * mix(0.62, 1.0, smoothstep(0.1, 1.3, depth)) + foam * 0.4, 0.0, 1.0));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  });
  if (!quality.mirror) lake.onBeforeRender = () => {};
  lake.name = 'lake'; group.add(lake);

  // brook ribbon
  const p = [], uv = [], fl = [], idx = []; let len = 0;
  brookPts.forEach((b, i) => {
    const a = brookPts[Math.max(0, i - 1)], c = brookPts[Math.min(brookPts.length - 1, i + 1)], dx = c.x - a.x, dz = c.z - a.z, l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l, steep = Math.min(1, Math.max(0, (a.y - c.y) / l * 1.6 - 0.12));
    if (i) len += Math.hypot(b.x - brookPts[i - 1].x, b.z - brookPts[i - 1].z, b.y - brookPts[i - 1].y);
    for (let s = -2; s <= 2; s++) { const wd = 3.6; p.push(b.x + nx * s / 2 * wd, b.y, b.z + nz * s / 2 * wd); uv.push(s / 2, len); fl.push(steep); }
    if (i) for (let s = 0; s < 4; s++) { const k = i * 5 + s; idx.push(k, k + 1, k - 5, k + 1, k - 4, k - 5); }
  });
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); bg.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); bg.setAttribute('aSteep', new THREE.Float32BufferAttribute(fl, 1)); bg.setIndex(idx);
  const brook = new THREE.Mesh(bg, new THREE.ShaderMaterial({
    fog: true, transparent: true, side: THREE.DoubleSide, uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...common, uHeight: terrainU.uHeight },
    vertexShader: `#include <fog_pars_vertex>
      attribute float aSteep; varying float vS; varying vec2 vUv; varying vec3 vW;
      void main(){ vS = aSteep; vUv = uv; vW = position; vec4 mvPosition = viewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
      }`,
    fragmentShader: /* glsl */`
      #include <common>
      #include <fog_pars_fragment>
      uniform sampler2D uNoise; uniform highp sampler2D uHeight; uniform vec3 uZen,uHor,uSunC,uSun; uniform float uTime; varying float vS; varying vec2 vUv; varying vec3 vW;
      float hAt(vec2 p){ vec2 g = (p + ${HALF.toFixed(1)}) / ${CELL.toFixed(4)}; ivec2 i = ivec2(g); vec2 f = fract(g);
        return mix(mix(texelFetch(uHeight,i,0).r, texelFetch(uHeight,i+ivec2(1,0),0).r, f.x), mix(texelFetch(uHeight,i+ivec2(0,1),0).r, texelFetch(uHeight,i+ivec2(1,1),0).r, f.x), f.y); }
      void main(){
        float depth = max(0.0, vW.y - hAt(vW.xz)), sp = 0.10 + vS * 0.35;
        float a = texture2D(uNoise, vec2(vUv.x * 0.22, vUv.y * 0.055 - uTime * sp)).b, b = texture2D(uNoise, vec2(vUv.x * 0.4 + 0.3, vUv.y * 0.10 - uTime * sp * 1.6)).a;
        vec3 v = normalize(cameraPosition - vW); vec3 n = normalize(vec3(a - 0.5, 1.2, b - 0.5)); float fr = 0.05 + 0.95 * pow(1.0 - max(dot(n, v), 0.0), 4.0);
        vec3 c = mix(vec3(0.10,0.27,0.24) * (uHor + 0.2), mix(uHor, uZen, 0.45), fr);
        c += uSunC * pow(max(dot(reflect(-v, n), uSun), 0.0), 60.0) * 0.6;
        float foam = smoothstep(0.62 - vS * 0.5, 0.80 - vS * 0.35, a * 0.55 + b * 0.55) + smoothstep(0.16, 0.0, depth) * 0.45;
        c = mix(c, uHor * 0.75 + uSunC * 0.35 + 0.08, clamp(foam, 0.0, 0.92));
        gl_FragColor = vec4(c, smoothstep(0.0, 0.08, depth) * mix(0.72, 0.96, max(vS, foam)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  }));
  brook.name = 'brook'; brook.frustumCulled = false; group.add(brook);
  return { group, lake };
}
