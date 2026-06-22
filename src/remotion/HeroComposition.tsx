"use client";

import { Composition } from "remotion";
import { NetworkAnimation } from "./NetworkAnimation";

export function HeroComposition() {
  return (
    <Composition
      id="NetworkHero"
      component={NetworkAnimation}
      durationInFrames={300}
      fps={30}
      width={1200}
      height={800}
    />
  );
}
