import { Composition } from "remotion";
import { JokerPage } from "./JokerPage";
import { totalFrames } from "./groupConfig";
import { S_TOTAL_END_FRAME } from "./sTimelineConfig";

export const Root: React.FC = () => {
  const fps = 60;

  // totalFrames 已包含开场（全局绝对帧），无需再加偏移
  return (
    <>
      <Composition
        id="JokerPage"
        component={JokerPage}
               durationInFrames={Math.max(totalFrames, S_TOTAL_END_FRAME)}
        fps={fps}
        width={2340}
        height={1080}
      />
    </>
  );
};