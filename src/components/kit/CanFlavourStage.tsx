"use client";

import { useEffect } from "react";
import ModelStage from "@/components/kit/ModelStage";
import BathLoofah from "@/components/models/BathLoofah";
import { useCanFlavour } from "./canFlavour";
import { introSignal } from "./introSignal";
import { useWebildHold } from "./webildReady";

export type CanFlavourStageProps = Record<string, unknown>;

const FLAVORS = [
  { color: "#688b72", strapColor: "#84a38d" }, // Matcha Mint
  { color: "#9e7f8e", strapColor: "#b298a4" }, // Lavender Bloom
  { color: "#a89f91", strapColor: "#bebaaf" }, // Vanilla Cream
];

export default function CanFlavourStage() {
  const release = useWebildHold();
  const { index } = useCanFlavour();
  const activeFlavor = FLAVORS[((index % FLAVORS.length) + FLAVORS.length) % FLAVORS.length] ?? FLAVORS[0];

  useEffect(() => {
    introSignal.markReady();
    release();
  }, [release]);

  return (
    <ModelStage
      model={<BathLoofah color={activeFlavor.color} strapColor={activeFlavor.strapColor} />}
      size={2.5}
      autoRotate={8}
      float={1}
    />
  );
}
