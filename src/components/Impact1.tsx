import { VFXParticles } from "r3f-vfx";
import { SphereGeometry } from "three";

export const Impact1 = () => {
  return (
    <VFXParticles
      geometry={new SphereGeometry(0.5, 16, 12)}
      emitCount={30}
      delay={1}
      intensity={2}
      size={[0.01, 0.03]}
      colorStart={["#ff7f2a"]}
      speed={[0.19, 4.35]}
      lifetime={[0.34, 0.65]}
      startPositionAsDirection={true}
      orientToDirection={true}
      stretchBySpeed={{
        factor: 2,
        maxStretch: 5,
      }}
      appearance="default"
      side={0}
      lighting="basic"
      emitterShape={2}
      emitterRadius={[0, 0.04]}
    />
  );
};
