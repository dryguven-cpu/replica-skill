import { Composition, Folder } from "remotion";
import { OrnekVideo } from "./OrnekVideo";
import { Scene } from "./Scene";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="OrnekVideo"
        component={OrnekVideo}
        width={1920}
        height={1080}
        fps={30}
        durationInFrames={210}
      />
      <Folder name="Sahneler">
        <Composition
          id="Scene"
          component={Scene}
          width={1920}
          height={1080}
          fps={30}
          durationInFrames={90}
          defaultProps={{
            title: "Merhaba Remotion",
            subtitle: "React ile video üretimi",
            style: {
              backgroundColor: "#0b1020",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            },
          }}
        />
      </Folder>
    </>
  );
};
