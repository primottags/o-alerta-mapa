import { Composition } from "remotion";
import { MainVideo } from "./MainVideo";

// 24s at 30fps
export const RemotionRoot = () => (
  <Composition
    id="main"
    component={MainVideo}
    durationInFrames={720}
    fps={30}
    width={1920}
    height={1080}
  />
);
