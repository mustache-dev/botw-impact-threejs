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

export const Impact3 = () => {
  const text = useTexture("./hit.png");
  text.colorSpace = SRGBColorSpace;
  text.minFilter = text.magFilter = LinearFilter;
  const colorNode = (progress) => {
    const col = color("#fc6717");
    const center = vec2(0.5);
    const baseUV = uv().mul(2).sub(0.5).add(vec2(0, -0.3));
    const baseUV2 = uv().mul(2.4).sub(0.5).add(vec2(-0.4, 0.3));
    const baseUV3 = uv().mul(1.8).sub(0.5).add(vec2(0.4, 0));
    const baseUV4 = uv().mul(2.2).sub(0.5).add(vec2(0, 0.05));

    const uv1 = baseUV;
    const uv2 = rotateUV(baseUV2, PI.sub(0.3), center);
    const uv3 = rotateUV(baseUV3, float(-1), center);
    const uv4 = rotateUV(baseUV4, float(Math.PI * 1.2), center);

    const s1 = texture(text, uv1).pow(2);
    const s2 = texture(text, uv2).pow(2);
    const s3 = texture(text, uv3).pow(2);
    const s4 = texture(text, uv4).pow(2);

    const combinedAlpha = s1.r.add(s2.r).add(s3.r).add(s4.r).clamp(0, 1);

    const ap = sin(progress.mul(PI));
    return vec4(col.mul(100), combinedAlpha.mul(ap));
  };
  return (
    <VFXParticles
      delay={1}
      size={1.3}
      fadeSize={[0, 1]}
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
      lifetime={0.2}
      orientToDirection={true}
      orientAxis="y"
      appearance="default"
      side={0}
      lighting="basic"
      emitterShape={1}
      colorNode={({ progress }) => colorNode(progress)}
    />
  );
};
