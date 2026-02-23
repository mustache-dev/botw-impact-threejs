import { useTexture } from "@react-three/fiber/webgpu";
import { VFXParticles } from "r3f-vfx";
import { LinearFilter, SRGBColorSpace } from "three";
import { PI } from "three/src/nodes/TSL.js";
import { texture, uv, vec2, vec4, float, cos, sin, color } from "three/tsl";

// Rotate UV around a pivot point by an angle in radians
const rotateUV = (uvCoord: any, angleRad: any, pivot: any) => {
  const c = cos(angleRad);
  const s = sin(angleRad);
  const offset = uvCoord.sub(pivot);
  return vec2(
    offset.x.mul(c).sub(offset.y.mul(s)),
    offset.x.mul(s).add(offset.y.mul(c)),
  ).add(pivot);
};

export const Impact4 = () => {
  const text = useTexture("./light.png");
  text.colorSpace = SRGBColorSpace;
  text.minFilter = text.magFilter = LinearFilter;
  const colorNode = (progress) => {
    const col = color("#fc6717");
    const center = vec2(0.5);
    const baseUV = vec2(uv().x.mul(0.4), uv().y.mul(3))
      .mul(6)
      .sub(0.5)
      .add(vec2(0.25, -8));

    const mask = texture(text, baseUV).r.mul(0.05);
    return vec4(col.mul(2), mask.mul(sin(progress.mul(PI))));
  };

  return (
    <VFXParticles
      delay={1}
      size={5}
      emitCount={8}
      fadeSize={[0.5, 1]}
      speed={[0.01, 0.01]}
      direction={[
        [0, 0],
        [0, 0],
        [0, 0],
      ]}
      rotation={[
        [0, 0],
        [-Math.PI, Math.PI],
        [0, 0],
      ]}
      lifetime={0.1}
      orientToDirection={true}
      orientAxis="y"
      appearance="default"
      side={0}
      lighting="basic"
      blending={2}
      emitterShape={1}
      colorNode={({ progress }) => colorNode(progress)}
    />
  );
};
