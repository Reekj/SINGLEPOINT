
import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function ShieldSculpture({ dark, reduceMotion }) {
  const navy = "#011d37";
  const sage = "#708575";
  const softGreen = "#b7d1ba";

  return (
    <Float
      speed={reduceMotion ? 0 : 1.1}
      rotationIntensity={reduceMotion ? 0 : 0.12}
      floatIntensity={reduceMotion ? 0 : 0.25}
    >
      <group rotation={[0.15, -0.25, 0]}>
        {/* Outer protective ring */}
        <mesh rotation={[0.12, 0, 0]}>
          <torusGeometry args={[1.75, 0.012, 12, 150]} />
          <meshStandardMaterial
            color={dark ? softGreen : sage}
            metalness={0.6}
            roughness={0.3}
            transparent
            opacity={0.5}
          />
        </mesh>

        {/* Inner orbital ring */}
        <mesh rotation={[0.5, 0.35, 0]}>
          <torusGeometry args={[1.42, 0.008, 8, 150]} />
          <meshStandardMaterial
            color={dark ? softGreen : navy}
            metalness={0.45}
            roughness={0.35}
            transparent
            opacity={0.3}
          />
        </mesh>

        {/* Shield-inspired central structure */}
        <mesh scale={[1.08, 1.28, 0.45]}>
          <icosahedronGeometry args={[1, 1]} />
          <meshPhysicalMaterial
            color={dark ? "#29546a" : "#a8bfc6"}
            metalness={0.3}
            roughness={0.15}
            transmission={0.22}
            thickness={1.1}
            clearcoat={1}
            clearcoatRoughness={0.12}
            flatShading
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Inner core */}
        <mesh scale={[0.66, 0.8, 0.28]}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color={dark ? softGreen : navy}
            metalness={0.45}
            roughness={0.32}
            flatShading
          />
        </mesh>

        {/* Central mark */}
        <mesh position={[0, 0, 0.36]}>
          <sphereGeometry args={[0.12, 32, 32]} />
          <meshStandardMaterial
            color={dark ? softGreen : "#ffffff"}
            metalness={0.2}
            roughness={0.25}
          />
        </mesh>
      </group>
    </Float>
  );
}

function Scene({ dark, reduceMotion }) {
  return (
    <>
      <ambientLight intensity={dark ? 1.1 : 1.7} />

      <directionalLight
        position={[4, 5, 6]}
        intensity={dark ? 3 : 2.5}
        color="#ffffff"
      />

      <pointLight
        position={[-4, -2, 4]}
        intensity={dark ? 20 : 12}
        color={dark ? "#a6cbb4" : "#c6e0d0"}
      />

      <ShieldSculpture
        dark={dark}
        reduceMotion={reduceMotion}
      />

      {!reduceMotion && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          minPolarAngle={Math.PI / 2.8}
          maxPolarAngle={Math.PI / 1.8}
          minAzimuthAngle={-0.45}
          maxAzimuthAngle={0.45}
        />
      )}
    </>
  );
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => setReduced(media.matches);
    update();

    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

function useDarkTheme() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;

    const update = () => {
      setDark(root.classList.contains("dark"));
    };

    update();

    const observer = new MutationObserver(update);

    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  return dark;
}

export default function HeroScene() {
  const dark = useDarkTheme();
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="h-full w-full"
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <Canvas
          camera={{
            position: [0, 0, 5.6],
            fov: 42,
          }}
          dpr={[1, 1.5]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          style={{ background: "transparent" }}
        >
          <Scene
            dark={dark}
            reduceMotion={reduceMotion}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}
