"use client";

import { Player } from "@remotion/player";
import { NetworkAnimation } from "@/remotion/NetworkAnimation";

export function NetworkPlayer() {
  return (
    <Player
      component={NetworkAnimation}
      durationInFrames={300}
      compositionWidth={1200}
      compositionHeight={800}
      fps={30}
      style={{ width: "100%", height: "100%" }}
      loop
      autoPlay
      controls={false}
      clickToPlay={false}
    />
  );
}
