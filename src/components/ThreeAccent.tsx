"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { useRef, Suspense } from "react";

function Orb() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const meshRef = useRef<any>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.002;
            meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.1;
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh ref={meshRef} position={[2, 0, 0]} scale={2.5}>
                <icosahedronGeometry args={[1, 1]} />
                <meshStandardMaterial
                    color="#8B5CF6"
                    wireframe
                    transparent
                    opacity={0.3}
                    roughness={0}
                    metalness={0.5}
                />
            </mesh>
            <mesh ref={meshRef} position={[2, 0, 0]} scale={2.45}>
                <icosahedronGeometry args={[1, 1]} />
                <meshStandardMaterial
                    color="#8B5CF6"
                    transparent
                    opacity={0.05}
                    roughness={0.1}
                />
            </mesh>
        </Float>
    );
}

export default function ThreeAccent() {
    return (
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none fade-in-delayed">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
                <Suspense fallback={null}>
                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                    <pointLight position={[-10, -10, -10]} intensity={1} color="#8B5CF6" />
                    <Orb />
                    <Environment preset="city" />
                </Suspense>
            </Canvas>
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent z-10" />
        </div>
    );
}
