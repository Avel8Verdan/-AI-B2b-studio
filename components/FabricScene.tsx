/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, Stars, Sphere, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

// 1. Flowing Silk/Satin Fabric Banner for the Hero section
const WavingFabric = ({ color, speed = 1.5, amplitude = 0.25 }: { color: string; speed?: number; amplitude?: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Create a grid of points for a custom waving plane
  const [gridSizeX, gridSizeY] = [32, 32];
  
  // Custom wave deformation using useFrame
  useFrame((state) => {
    if (meshRef.current) {
      const geometry = meshRef.current.geometry as THREE.PlaneGeometry;
      const posAttr = geometry.attributes.position;
      const time = state.clock.getElapsedTime();
      
      for (let i = 0; i < posAttr.count; i++) {
        const x = posAttr.getX(i);
        const y = posAttr.getY(i);
        
        // Complex wave function for natural organic silk movement
        const wave1 = Math.sin(x * 0.8 + time * speed) * amplitude;
        const wave2 = Math.cos(y * 0.6 + time * speed * 1.2) * (amplitude * 0.7);
        const wave3 = Math.sin((x + y) * 0.4 + time * speed * 0.8) * (amplitude * 0.5);
        
        posAttr.setZ(i, wave1 + wave2 + wave3);
      }
      
      posAttr.needsUpdate = true;
      geometry.computeVertexNormals();
      
      // Gentle floating rotation
      meshRef.current.rotation.y = Math.sin(time * 0.2) * 0.1;
      meshRef.current.rotation.x = -Math.PI / 6 + Math.cos(time * 0.15) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 6, 0, 0]} castShadow receiveShadow>
      <planeGeometry args={[7, 4, gridSizeX, gridSizeY]} />
      <meshStandardMaterial
        color={color}
        roughness={0.15}
        metalness={0.1}
        clearcoat={0.9}
        clearcoatRoughness={0.1}
        side={THREE.DoubleSide}
        flatShading={false}
      />
    </mesh>
  );
};

export const FabricHeroScene: React.FC = () => {
  const [goldTheme, setGoldTheme] = useState(true);
  const color = goldTheme ? '#C5A059' : '#D4C9BC'; // Luxury Gold vs Off-White Linen

  return (
    <div className="absolute inset-0 z-0 opacity-85 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} shadows>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} castShadow />
        <pointLight position={[-5, 5, -2]} intensity={0.8} color="#fff" />
        <pointLight position={[5, -5, 2]} intensity={0.5} color={color} />
        
        <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.3}>
          <WavingFabric color={color} />
        </Float>
        
        <Environment preset="studio" />
        <Stars radius={80} depth={30} count={300} factor={2} saturation={0.5} fade speed={0.5} />
      </Canvas>
      
      {/* Visual Controls overlay (extremely elegant & subtle, research-style) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-auto z-20 flex gap-4 bg-white/85 backdrop-blur-md border border-stone-200/60 px-4 py-2.5 rounded-full shadow-sm text-[11px] tracking-widest font-mono text-stone-600 uppercase">
        <span className="text-stone-400 font-bold mr-1">3D INTERACTIVE BANNER:</span>
        <button 
          onClick={() => setGoldTheme(true)} 
          className={`transition-colors cursor-pointer ${goldTheme ? 'text-stone-900 font-bold border-b border-stone-900' : 'hover:text-stone-900'}`}
        >
          Шелк (Gold)
        </button>
        <span className="text-stone-300">|</span>
        <button 
          onClick={() => setGoldTheme(false)} 
          className={`transition-colors cursor-pointer ${!goldTheme ? 'text-stone-900 font-bold border-b border-stone-900' : 'hover:text-stone-900'}`}
        >
          Лен (Cream)
        </button>
      </div>
    </div>
  );
};


// 2. Microscopic Weave Visualizer (Research-grade crossed threads representation)
interface FabricWeaveSceneProps {
  density: number;    // 3 to 10 threads
  thickness: number;  // 0.05 to 0.15
  weaveType: 'plain' | 'twill' | 'satin';
  colorWarp: string;  // Warp threads (longitudinal)
  colorWeft: string;  // Weft threads (transverse)
}

const MicroscopicWeave: React.FC<FabricWeaveSceneProps> = ({ density, thickness, weaveType, colorWarp, colorWeft }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.3;
      groupRef.current.rotation.x = 0.4 + Math.cos(t * 0.1) * 0.15;
    }
  });

  const threads = useMemo(() => {
    const arr = [];
    const step = 2.4 / (density - 1);
    const start = -1.2;

    // Weave pattern calculations:
    // Plain: over 1, under 1
    // Twill: over 2, under 2 (diagonal)
    // Satin: over 4, under 1 (long floats)
    const getZOffset = (i: number, j: number, type: 'plain' | 'twill' | 'satin', isWarp: boolean) => {
      if (type === 'plain') {
        const over = (i + j) % 2 === 0;
        return (over ? 1 : -1) * (thickness * 0.95);
      } else if (type === 'twill') {
        const over = ((i - j + 100) % 3) < 2;
        return (over ? 1 : -1) * (thickness * 0.95);
      } else { // satin
        // High float warp
        if (isWarp) {
          const under = (i * 2 + j) % 5 === 0;
          return (under ? -1.2 : 1) * (thickness * 0.95);
        } else {
          const over = (i * 2 + j) % 5 === 0;
          return (over ? 1.2 : -1) * (thickness * 0.95);
        }
      }
    };

    // 1. Warp Threads (vertical, long, running along Y axis)
    for (let i = 0; i < density; i++) {
      const x = start + i * step;
      // We divide the long thread into segments to deform it according to weave offsets
      for (let j = 0; j < density - 1; j++) {
        const y1 = start + j * step;
        const y2 = start + (j + 1) * step;
        const midY = (y1 + y2) / 2;
        const len = step + 0.05;

        // Calculate Z height of this segment based on cross-points
        const z1 = getZOffset(i, j, weaveType, true);
        const z2 = getZOffset(i, j + 1, weaveType, true);
        const midZ = (z1 + z2) / 2;

        // Angle for diagonal segments
        const angle = Math.atan2(z2 - z1, step);

        arr.push({
          id: `warp-${i}-${j}`,
          type: 'warp',
          position: [x, midY, midZ] as [number, number, number],
          rotation: [angle, 0, 0] as [number, number, number],
          length: len,
          color: colorWarp
        });
      }
    }

    // 2. Weft Threads (horizontal, running along X axis)
    for (let j = 0; j < density; j++) {
      const y = start + j * step;
      for (let i = 0; i < density - 1; i++) {
        const x1 = start + i * step;
        const x2 = start + (i + 1) * step;
        const midX = (x1 + x2) / 2;
        const len = step + 0.05;

        // Weft passes over/under opposite of warp
        const z1 = -getZOffset(i, j, weaveType, true);
        const z2 = -getZOffset(i + 1, j, weaveType, true);
        const midZ = (z1 + z2) / 2;

        const angle = Math.atan2(z2 - z1, step);

        arr.push({
          id: `weft-${i}-${j}`,
          type: 'weft',
          position: [midX, y, midZ] as [number, number, number],
          rotation: [0, 0, -angle + Math.PI / 2] as [number, number, number],
          length: len,
          color: colorWeft
        });
      }
    }

    return arr;
  }, [density, thickness, weaveType, colorWarp, colorWeft]);

  return (
    <group ref={groupRef} scale={[1.4, 1.4, 1.4]}>
      {threads.map((t) => (
        <group key={t.id} position={t.position} rotation={t.rotation}>
          <Cylinder args={[thickness, thickness, t.length, 12, 1]}>
            <meshStandardMaterial
              color={t.color}
              roughness={0.6}
              metalness={0.05}
              bumpScale={0.05}
            />
          </Cylinder>
          {/* Subtle thread fiber details */}
          <Cylinder args={[thickness * 1.05, thickness * 1.05, t.length * 0.9, 6, 1]} position={[0, 0, 0]}>
            <meshStandardMaterial
              color={t.color}
              wireframe
              transparent
              opacity={0.15}
            />
          </Cylinder>
        </group>
      ))}

      {/* Background backing board */}
      <mesh position={[0, 0, -0.4]} receiveShadow>
        <planeGeometry args={[3, 3]} />
        <meshStandardMaterial color="#FAF9F5" roughness={0.9} metalness={0.0} transparent opacity={0.3} />
      </mesh>
    </group>
  );
};

export const FabricWeaveScene: React.FC<FabricWeaveSceneProps> = (props) => {
  return (
    <div className="w-full h-80 relative bg-stone-50 rounded-xl border border-stone-200 overflow-hidden shadow-inner">
      <Canvas camera={{ position: [0, 0, 3.2], fov: 45 }} shadows>
        <ambientLight intensity={0.7} />
        <spotLight position={[5, 5, 5]} angle={0.25} penumbra={1} intensity={1.5} castShadow />
        <pointLight position={[-3, -3, 2]} intensity={0.4} />
        
        <MicroscopicWeave {...props} />
        
        <Environment preset="studio" />
      </Canvas>

      <div className="absolute top-3 right-3 bg-stone-900/80 text-white font-mono text-[9px] tracking-widest px-2 py-1 rounded select-none">
        MICRO-STRUCTURAL WEAVE
      </div>
    </div>
  );
};


// 3. Drape Form Tester (drapes fabric on a sphere to see structural fall)
interface FabricDrapeSceneProps {
  fabricType: 'silk' | 'linen' | 'wool' | 'jacquard';
  color: string;
}

const FabricDrapedForm: React.FC<FabricDrapeSceneProps> = ({ fabricType, color }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  // Dynamic parameters based on fabric characteristics
  const config = useMemo(() => {
    switch (fabricType) {
      case 'silk':
        return { distort: 0.5, speed: 2.2, roughness: 0.1, metalness: 0.25, clearcoat: 1.0 };
      case 'linen':
        return { distort: 0.15, speed: 0.7, roughness: 0.8, metalness: 0.05, clearcoat: 0.0 };
      case 'wool':
        return { distort: 0.22, speed: 0.4, roughness: 0.9, metalness: 0.0, clearcoat: 0.0 };
      case 'jacquard':
        return { distort: 0.3, speed: 1.1, roughness: 0.4, metalness: 0.15, clearcoat: 0.3 };
      default:
        return { distort: 0.3, speed: 1.0, roughness: 0.5, metalness: 0.1, clearcoat: 0.5 };
    }
  }, [fabricType]);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      // Rotate draped sample slowly
      meshRef.current.rotation.y = t * 0.15;
      meshRef.current.rotation.x = Math.sin(t * 0.08) * 0.1;
      
      // Update custom distortion values slightly over time to show weight fluctuations
      const geometry = meshRef.current.geometry as THREE.SphereGeometry;
      const pos = geometry.attributes.position;
      const count = pos.count;
      
      for (let i = 0; i < count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        
        // Simulates realistic heavy drape falling downwards
        const factor = y < 0 ? (0.1 + Math.abs(y) * 0.2) : 0.05;
        const wave = Math.sin(x * 2.5 + t * config.speed) * config.distort * factor;
        const waveY = Math.cos(z * 2.0 + t * config.speed * 0.8) * config.distort * factor * 0.6;
        
        // Displace sphere vertices to simulate drapery
        pos.setX(i, x + wave);
        pos.setY(i, y + waveY);
      }
      pos.needsUpdate = true;
      geometry.computeVertexNormals();
    }
  });

  return (
    <group position={[0, -0.2, 0]}>
      {/* Decorative center support stand */}
      <Cylinder args={[0.04, 0.04, 2.5, 16]} position={[0, -0.6, 0]}>
        <meshStandardMaterial color="#2d2a26" roughness={0.4} metalness={0.7} />
      </Cylinder>
      <Cylinder args={[0.6, 0.6, 0.08, 32]} position={[0, -1.8, 0]}>
        <meshStandardMaterial color="#2d2a26" roughness={0.4} metalness={0.7} />
      </Cylinder>

      {/* Main draped sphere representing cloth hanging on form */}
      <Sphere ref={meshRef} args={[1.05, 48, 48]} position={[0, 0.2, 0]}>
        <meshStandardMaterial
          color={color}
          roughness={config.roughness}
          metalness={config.metalness}
          clearcoat={config.clearcoat}
          clearcoatRoughness={0.2}
          bumpScale={0.01}
          flatShading={false}
        />
      </Sphere>
    </group>
  );
};

export const FabricDrapeScene: React.FC<FabricDrapeSceneProps> = (props) => {
  return (
    <div className="w-full h-96 relative bg-gradient-to-b from-stone-900 to-stone-950 rounded-xl border border-stone-800 overflow-hidden shadow-2xl">
      <Canvas camera={{ position: [0, 0, 3.4], fov: 40 }} shadows>
        <ambientLight intensity={0.4} />
        <spotLight position={[4, 5, 4]} angle={0.3} penumbra={1} intensity={2} color="#fff" castShadow />
        <spotLight position={[-4, 3, -4]} angle={0.4} penumbra={1} intensity={0.5} color="#C5A059" />
        <pointLight position={[0, -2, 3]} intensity={0.4} color="#C5A059" />
        
        <FabricDrapedForm {...props} />
        
        <Environment preset="studio" />
      </Canvas>
      <div className="absolute top-4 left-4 text-left font-mono">
        <span className="block text-[9px] uppercase tracking-widest text-nobel-gold">TACTILE TEST</span>
        <span className="text-xs text-stone-400 capitalize">{props.fabricType} Drape Simulation</span>
      </div>
      <div className="absolute bottom-4 right-4 bg-stone-800/60 border border-stone-700/50 rounded px-3 py-1 text-[10px] text-stone-300 font-mono tracking-widest">
        STABILITY RATING: {props.fabricType === 'silk' ? '9.4' : props.fabricType === 'linen' ? '8.8' : props.fabricType === 'wool' ? '9.1' : '9.6'} (EXPERT GRADE)
      </div>
    </div>
  );
};
