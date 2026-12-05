import { Track, useVideoConfig } from "remotion";
import { Scene } from "./Scene";

export const OrnekVideo = () => {
  const { fps } = useVideoConfig();

  return (
    <Track name="Sahneler">
      <Scene
        name="Açılış"
        durationInFrames={3 * fps}
        title="Merhaba Remotion"
        subtitle="React ile video üretimi"
        style={{
          backgroundColor: "#0b1020",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
      <Scene
        name="Kapanış"
        from={3 * fps}
        durationInFrames={4 * fps}
        title="Kodla anlat"
        subtitle="Her kare bir React bileşeni"
        style={{
          backgroundColor: "#16213e",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      />
    </Track>
  );
};
