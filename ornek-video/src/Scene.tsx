import { Easing, interpolate, Interactive, useCurrentFrame, useVideoConfig } from "remotion";

type SceneProps = {
  readonly title: string;
  readonly subtitle: string;
};

const SceneInner = ({ title, subtitle }: SceneProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      <Interactive.Div
        name="Accent bar"
        style={{
          width: 180,
          height: 14,
          borderRadius: 7,
          backgroundColor: "#4f8cff",
          marginBottom: 48,
          scale: interpolate(frame, [0, 0.6 * fps], [0, 1], {
            easing: Easing.spring({ damping: 200 }),
            output: "perceptual-scale",
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
      <Interactive.Div
        name="Title"
        style={{
          fontFamily: "Helvetica, Arial, sans-serif",
          fontSize: 140,
          fontWeight: 800,
          color: "#ffffff",
          textAlign: "center",
          opacity: interpolate(frame, [0.2 * fps, 1 * fps], [0, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.2 * fps, 1 * fps], ["0px 60px", "0px 0px"], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {title}
      </Interactive.Div>
      <Interactive.Div
        name="Subtitle"
        style={{
          fontFamily: "Helvetica, Arial, sans-serif",
          fontSize: 56,
          fontWeight: 400,
          color: "#b8c4d9",
          textAlign: "center",
          marginTop: 32,
          opacity: interpolate(frame, [0.7 * fps, 1.5 * fps], [0, 1], {
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {subtitle}
      </Interactive.Div>
    </>
  );
};

export const Scene = Interactive.create({
  Component: SceneInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
    title: { type: "string", default: "", description: "Başlık" },
    subtitle: { type: "string", default: "", description: "Alt başlık" },
  },
});
