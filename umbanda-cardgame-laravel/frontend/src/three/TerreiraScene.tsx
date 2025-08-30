import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment } from '@react-three/drei';

// Respeito cultural: cena genérica inspirada em um terreiro (sem símbolos exclusivos)
export const TerreiraScene: React.FC = () => {
  return (
    <Canvas camera={{ position: [4, 4, 6], fov: 50 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={0.8} />
      <Suspense fallback={null}>
        {/* Chão de terra batida (genérico) */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#8c6a4a" />
        </mesh>

        {/* Congá genérico: apenas estrutura, sem imagens específicas */}
        <group position={[0, 1, -4]}>
          <mesh castShadow>
            <boxGeometry args={[4, 2, 0.3]} />
            <meshStandardMaterial color="#eee" />
          </mesh>
          <mesh position={[0, -1.1, 0]}>
            <boxGeometry args={[4.5, 0.2, 1]} />
            <meshStandardMaterial color="#444" />
          </mesh>
        </group>

        {/* Atabaques genéricos */}
        {[-1.5, 0, 1.5].map((x, i) => (
          <mesh key={i} position={[x, 0.9, -2]} castShadow>
            <cylinderGeometry args={[0.25, 0.35, 1.8, 16]} />
            <meshStandardMaterial color="#a87" />
          </mesh>
        ))}

        {/* Área para a roda de jogo */}
        <mesh position={[0, 0.01, 1]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.5, 1.6, 64]} />
          <meshStandardMaterial color="#d6b" opacity={0.4} transparent />
        </mesh>

        <ContactShadows position={[0, 0, 0]} opacity={0.4} />
        <Environment preset="sunset" />
      </Suspense>
      <OrbitControls enablePan={false} />
    </Canvas>
  );
};

