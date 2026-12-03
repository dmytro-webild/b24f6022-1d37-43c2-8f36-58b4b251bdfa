"use client";

import { useEffect } from "react";
import { introSignal } from "./introSignal";
import { useWebildHold } from "./webildReady";

export type CanFlavourStageProps = Record<string, unknown>;

export default function CanFlavourStage() {
  const release = useWebildHold();

  useEffect(() => {
    introSignal.markReady();
    release();
  }, [release]);

  return null;
}
