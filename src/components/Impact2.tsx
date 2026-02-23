import {
  uv,
  vec2,
  vec4,
  step,
  float,
  color,
  texture,
  time,
  instanceIndex,
  atan2,
  PI2,
} from "three/tsl";
import { VFXParticles } from "r3f-vfx";
import { PlaneGeometry, RepeatWrapping } from "three/webgpu";
import { useEffect, useMemo } from "react";
import { useTexture } from "@react-three/fiber";

export const Impact2 = () => {
  const col = color("#fc6717");
  const noiseTex = useTexture("./noise.png");
  noiseTex.wrapS = noiseTex.wrapT = RepeatWrapping;

  const colorNode = (progress: typeof float) => {
    const center = vec2(0.5);
    const dist = uv().mul(2).sub(1).length();
    const thickness = float(0.02);
    const circle = step(dist, float(0.4));
    const innerCircle = float(float(1.2).add(progress)).sub(dist).max(0);
    const centered = uv().sub(0.5);
    const angle = atan2(centered.y, centered.x).div(PI2).add(0.5);
    const radius = centered.length().mul(2);
    const n = texture(
      noiseTex,
      vec2(angle, radius.sub(time.add(instanceIndex).mul(float(0.4)))).mul(0.5),
    )
      // .blur(0.5)
      .r.pow(4);
    return vec4(col.mul(800), circle.sub(innerCircle).mul(n));
    // return vec4(n.r);
  };

  return (
    <>
      <VFXParticles
        autoStart={true}
        delay={1}
        curveTexturePath={"./impact2.bin"}
        // geometry={new PlaneGeometry(1, 1, 1, 1)}
        maxParticles={10}
        delay={1}
        size={10}
        speed={0}
        fadeSize={[1, 0]}
        colorStart={["#ffffff"]}
        fadeOpacity={[1, 0]}
        lifetime={1}
        friction={{
          intensity: 0,
          easing: "linear",
        }}
        emitCount={1}
        appearance="gradient"
        blending={2}
        lighting="basic"
        emitterShape={1}
        emitterHeight={[0, 1]}
        emitterDirection={[0, 1, 0]}
        colorNode={({ progress }) => colorNode(progress)}
      />
    </>
  );
};
