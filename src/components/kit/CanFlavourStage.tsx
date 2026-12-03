"use client";

import { useEffect } from "react";
import ModelStage from "@/components/kit/ModelStage";
import BathLoofah from "@/components/models/BathLoofah";
import { introSignal } from "./introSignal";
import { useWebildHold } from "./webildReady";

export type CanFlavourStageProps = Record<string, unknown>;

export default function CanFlavourStage() {
  const release = useWebildHold();

  useEffect(() => {
    introSignal.markReady();
    release();
  }, [release]);

  return <ModelStage model={<BathLoofah />} size={2.5} autoRotate={8} float={1} />;
}
