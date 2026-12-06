import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, Preload, Text } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { skills } from "../data/portfolio";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useInView } from "../hooks/useInView";

type SkillPoint = {
  label: string;
  group: string;
  strength: number;
  position: [number, number, number];
};

function GalaxyNode({ skill, index }: { skill: SkillPoint; index: number }) {
  const [hovered, setHovered] = useState(false);
  const mesh = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!mesh.current) {
      return;
    }

    const pulse = Math.sin(clock.elapsedTime * 1.7 + index) * 0.04;
    mesh.current.scale.setScalar((hovered ? 1.2 : 1) + pulse);
  });

  const color =
    skill.group === "Product"
      ? "#FFE24A"
      : skill.group === "Tech"
      ? "#8FA2FF"
      : skill.group === "Tools"
      ? "#E5A93C"
      : "#C084FC";

  return (
    <group position={skill.position}>
      <Float speed={1.1 + index * 0.02} floatIntensity={0.18} rotationIntensity={0.18}>
        <mesh
          ref={mesh}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <sphereGeometry args={[0.13 + skill.strength * 0.08, 32, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 1.1 : 0.42}
            metalness={0.4}
            roughness={0.2}
          />
        </mesh>
        <Text
          position={[0, -0.34, 0]}
          fontSize={0.1}
          color={hovered ? "#ffffff" : "#b7c2c9"}
          anchorX="center"
          anchorY="middle"
          maxWidth={1.2}
        >
          {skill.label}
        </Text>
      </Float>
    </group>
  );
}

function Galaxy({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const points = useMemo<SkillPoint[]>(() => {
    // the chip list shows every skill; the galaxy keeps to a set that stays readable
    return skills
      .filter((skill) => skill.galaxy !== false)
      .map((skill, index) => {
      const angle = index * 2.399963;
      const radius = 1.15 + (index % 5) * 0.24;
      const y = ((index % 7) - 3) * 0.24;

      return {
        ...skill,
        position: [
          Math.cos(angle) * radius,
          y,
          Math.sin(angle) * radius * 0.72
        ] as [number, number, number]
      };
    });
  }, []);

  useFrame(({ clock, pointer }) => {
    if (!group.current || reduced) {
      return;
    }

    group.current.rotation.y = clock.elapsedTime * 0.08 + pointer.x * 0.22;
    group.current.rotation.x = pointer.y * 0.08;
  });

  return (
    <group ref={group}>
      <pointLight color="#8FA2FF" intensity={3.4} position={[0, 1.8, 2.4]} />
      <pointLight color="#FFE24A" intensity={2.6} position={[2.8, -1.6, 1.4]} />
      <mesh>
        <torusGeometry args={[1.62, 0.004, 8, 180]} />
        <meshBasicMaterial color="#2c6670" transparent opacity={0.34} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.12, 0.004, 8, 180]} />
        <meshBasicMaterial color="#783829" transparent opacity={0.3} />
      </mesh>
      {points.map((skill, index) => (
        <GalaxyNode skill={skill} index={index} key={skill.label} />
      ))}
    </group>
  );
}

export function SkillGalaxyScene() {
  const reduced = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, "150px");

  return (
    <div ref={containerRef} className="skill-galaxy">
      <Canvas
        frameloop={isInView ? "always" : "never"}
        dpr={typeof window !== "undefined" && window.innerWidth < 768 ? [1, 1.25] : [1, 1.4]}
        camera={{ position: [0, 0, 5], fov: 48 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.45} />
        <Galaxy reduced={reduced} />
        <Html position={[0, -1.85, 0]} center className="galaxy-hud">
          Product x AI x Strategy
        </Html>
        <Preload all />
      </Canvas>
    </div>
  );
}
