import { Canvas } from "@react-three/fiber";

import { OrbitControls } from "@react-three/drei";
import { PostProcessing } from "./components/postprocessing";
// import { WobblySphere2 } from "./components/wobblySphere2";
import { Model } from "./components/Checkered_tile_floor";
import { Lights } from "./components/lights";
import { Impact1 } from "./components/Impact1";
import { Impact2 } from "./components/Impact2";
import { Impact3 } from "./components/Impact3";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber/webgpu";
import { damp } from "three/src/math/MathUtils.js";
import { Impact4 } from "./components/Impact4";

// let t = 0;
function App() {
  const lightRef = useRef();

  // useFrame(({ delta }) => {
  //   t += delta;
  //   if (!lightRef.current) return;
  //   if (t > 1) {
  //     lightRef.current.intensity = 50;
  //     t = 0;
  //   }
  //   lightRef.current.intensity = damp(lightRef.current.intensity, 0, 12, delta);
  // });
  return (
    <>
      <Canvas renderer={{ forceWebGL: false }} hmr={true}>
        <Lights />
        <Model />
        <Impact1 />
        <Impact2 />
        <Impact3 />
        <Impact4 />
        <pointLight ref={lightRef} color="#fc6717" intensity={0} />
        <OrbitControls />
        <PostProcessing />
      </Canvas>
    </>
  );
}

export default App;
