"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Particles({ count = 2200 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);

  const { positions, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // distribute on a soft sphere shell with noise
      const r = 3 + Math.random() * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = r * Math.cos(phi);
      scales[i] = 0.5 + Math.random() * 1.5;
    }
    return { positions, scales };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColorA: { value: new THREE.Color("#60a5fa") }, // electric
      uColorB: { value: new THREE.Color("#a855f7") }, // neon
      uColorC: { value: new THREE.Color("#22d3ee") }, // cyan
    }),
    []
  );

  useFrame((state, delta) => {
    if (mat.current) {
      mat.current.uniforms.uTime.value += delta;
      const target = mat.current.uniforms.uPointer.value as THREE.Vector2;
      target.x += (state.pointer.x - target.x) * 0.06;
      target.y += (state.pointer.y - target.y) * 0.06;
    }
    if (ref.current) {
      ref.current.rotation.y += delta * 0.04;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-aScale"
          args={[scales, 1]}
        />
      </bufferGeometry>
      <shaderMaterial
        ref={mat}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader={/* glsl */ `
          uniform float uTime;
          uniform vec2 uPointer;
          attribute float aScale;
          varying float vAlpha;
          varying float vMix;

          void main() {
            vec3 p = position;
            float t = uTime * 0.6;
            // gentle wave
            p.x += sin(t + position.y * 0.7) * 0.18;
            p.y += cos(t + position.z * 0.6) * 0.18;
            p.z += sin(t + position.x * 0.5) * 0.18;

            // pointer parallax pull
            p.x += uPointer.x * 0.6;
            p.y += uPointer.y * 0.4;

            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            float dist = length(mv.xyz);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = aScale * (180.0 / dist);

            vAlpha = clamp(1.0 - dist / 12.0, 0.05, 1.0);
            vMix = 0.5 + 0.5 * sin(uTime * 0.7 + position.x * 0.4 + position.y * 0.4);
          }
        `}
        fragmentShader={/* glsl */ `
          precision highp float;
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          uniform vec3 uColorC;
          varying float vAlpha;
          varying float vMix;

          void main() {
            vec2 uv = gl_PointCoord - 0.5;
            float d = length(uv);
            // soft circular glow
            float core = smoothstep(0.5, 0.0, d);
            float halo = smoothstep(0.5, 0.15, d) * 0.5;
            float a = (core + halo) * vAlpha;
            if (a < 0.01) discard;

            vec3 mixAB = mix(uColorA, uColorB, vMix);
            vec3 col = mix(mixAB, uColorC, smoothstep(0.0, 1.0, sin(vMix * 3.14)));
            gl_FragColor = vec4(col, a);
          }
        `}
      />
    </points>
  );
}

function Core() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.18;
      ref.current.rotation.x += delta * 0.06;
      const s = 1 + Math.sin(state.clock.elapsedTime * 1.2) * 0.04;
      ref.current.scale.setScalar(s);
    }
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1.05, 1]} />
      <meshBasicMaterial
        color="#60a5fa"
        wireframe
        transparent
        opacity={0.18}
      />
    </mesh>
  );
}

function CoreInner() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 2.4) * 0.06;
      ref.current.scale.setScalar(s);
    }
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.55, 32, 32]} />
      <meshBasicMaterial color="#a855f7" transparent opacity={0.18} />
    </mesh>
  );
}

export function ParticleUniverse() {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 7], fov: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <color attach="background" args={["#04060B"]} />
      <fog attach="fog" args={["#04060B", 6, 16]} />
      <Particles count={2400} />
      <Core />
      <CoreInner />
    </Canvas>
  );
}
