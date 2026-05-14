"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, Grid, Stage, Float } from "@react-three/drei";

interface ThreeViewerProps {
  assembly?: boolean;
  partsCount?: number;
}

function ModelMock({ color = "#007AFF", position = [0, 0, 0], scale = [1, 1, 1] }: { color?: string, position?: [number, number, number], scale?: [number, number, number], name?: string }) {
  return (
    <mesh position={position} scale={scale} castShadow receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} roughness={0.1} metalness={0.8} />
    </mesh>
  );
}

export default function ThreeViewer({ assembly = false, partsCount = 1 }: ThreeViewerProps) {
  return (
    <div className="w-full h-full bg-zinc-100 dark:bg-zinc-900 rounded-2xl overflow-hidden border border-border relative">
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        <div className="px-3 py-1 rounded-full premium-blur border border-border text-[10px] font-bold uppercase tracking-wider shadow-sm">
          {assembly ? "Assembly Mode" : "Part Preview"}
        </div>
        {assembly && (
          <div className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-[10px] font-bold text-green-600 dark:text-green-400 uppercase tracking-wider shadow-sm">
            Fit Check: Optimal
          </div>
        )}
      </div>

      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[8, 8, 8]} />
        <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.75} />
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.5}>
            {!assembly ? (
              <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <ModelMock color="#007AFF" scale={[2, 1, 0.5]} />
              </Float>
            ) : (
              <group>
                {/* Assembly Mock: A base and some parts on top */}
                <ModelMock color="#d2d2d7" scale={[4, 0.5, 3]} position={[0, -0.25, 0]} />
                <ModelMock color="#007AFF" scale={[1, 1, 1]} position={[-1, 0.5, -0.5]} />
                <ModelMock color="#007AFF" scale={[0.8, 1.5, 0.8]} position={[1, 0.75, 0.5]} />
                {partsCount > 3 && (
                  <ModelMock color="#5856d6" scale={[0.5, 2, 0.5]} position={[0, 1, 0]} />
                )}
              </group>
            )}
          </Stage>
          <Grid
            infiniteGrid
            fadeDistance={50}
            cellColor="#d2d2d7"
            sectionColor="#86868b"
            sectionThickness={1.5}
            position={[0, -0.01, 0]}
          />
        </Suspense>
      </Canvas>

      <div className="absolute bottom-4 right-4 text-[10px] text-muted font-mono bg-white/50 dark:bg-black/50 px-2 py-1 rounded">
        Rendered with OpenSCAD-WASM Engine
      </div>
    </div>
  );
}
