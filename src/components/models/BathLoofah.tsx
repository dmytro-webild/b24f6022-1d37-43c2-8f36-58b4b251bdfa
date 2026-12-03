"use client";

import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { useParts, placed } from "@/components/kit/codeModel";

type BathLoofahProps = {
  color?: string;
  strapColor?: string;
};

export default function BathLoofah({
  color = "#7ca982", // Pastel Matcha Mint
  strapColor = "#95be9b",
}: BathLoofahProps) {
  const parts = useParts(() => {
    // Materials
    const meshMaterial = new THREE.MeshPhysicalMaterial({
      name: "paint",
      color: new THREE.Color(color),
      roughness: 0.42,
      metalness: 0.05,
      clearcoat: 0.35,
      clearcoatRoughness: 0.2,
      transmission: 0.15, // Soft translucent mesh look
      opacity: 0.95,
      transparent: true,
      side: THREE.DoubleSide,
    });

    const strapMaterial = new THREE.MeshStandardMaterial({
      name: "trim",
      color: new THREE.Color(strapColor),
      roughness: 0.55,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });

    const woodMaterial = new THREE.MeshStandardMaterial({
      name: "plastic",
      color: new THREE.Color("#c8a782"), // Wooden cinch toggle
      roughness: 0.6,
      metalness: 0.1,
    });

    const cordMaterial = new THREE.MeshStandardMaterial({
      name: "rubber",
      color: new THREE.Color("#f2efe9"),
      roughness: 0.8,
    });

    // 1. Bath Ball Loofah Pouf Geometries (ruffled overlapping mesh layers)
    const ruffleGeometries: THREE.BufferGeometry[] = [];
    const ruffleCount = 20;

    for (let i = 0; i < ruffleCount; i++) {
      const radius = 0.55 + (i % 3) * 0.05;
      const tube = 0.22 + (i % 2) * 0.04;
      const geo = new THREE.TorusGeometry(radius, tube, 16, 32);

      const phi = (i / ruffleCount) * Math.PI * 2;
      const theta = ((i * 1.618) % 1) * Math.PI - Math.PI / 2;

      const rotGeo = placed(geo, {
        rotation: [phi + i * 0.4, theta + i * 0.7, i * 0.3],
        scale: [1 + (i % 4) * 0.04, 1 + ((i + 1) % 3) * 0.05, 1],
      });

      ruffleGeometries.push(rotGeo);
    }

    const coreGeo = new THREE.IcosahedronGeometry(0.55, 3);
    ruffleGeometries.push(coreGeo);

    const poufGeo = mergeGeometries(
      ruffleGeometries.map((g) => (g.index ? g.toNonIndexed() : g))
    );
    ruffleGeometries.forEach((g) => g.dispose());

    // 2. Long 2-in-1 Towel Strap (Back Scrubber Strip)
    const curvePoints: THREE.Vector3[] = [];
    const strapLength = 3.6;
    const segments = 40;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const x = (t - 0.5) * strapLength;
      const y = Math.sin(t * Math.PI * 2) * 0.15 - t * 0.1;
      const z = Math.cos(t * Math.PI * 1.5) * 0.25;
      curvePoints.push(new THREE.Vector3(x, y, z));
    }
    const path = new THREE.CatmullRomCurve3(curvePoints);

    const strapShape = new THREE.Shape();
    strapShape.moveTo(-0.02, -0.38);
    strapShape.lineTo(0.02, -0.38);
    strapShape.lineTo(0.02, 0.38);
    strapShape.lineTo(-0.02, 0.38);
    strapShape.closePath();

    const strapGeo = new THREE.ExtrudeGeometry(strapShape, {
      steps: 60,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      extrudePath: path,
    });

    // 3. End Loop Handles
    const pLeft = curvePoints[0];
    const handleLeftGeo = placed(new THREE.TorusGeometry(0.25, 0.04, 12, 24), {
      position: [pLeft.x, pLeft.y, pLeft.z],
      rotation: [0, Math.PI / 2, 0],
    });

    const pRight = curvePoints[curvePoints.length - 1];
    const handleRightGeo = placed(new THREE.TorusGeometry(0.25, 0.04, 12, 24), {
      position: [pRight.x, pRight.y, pRight.z],
      rotation: [0, Math.PI / 2, 0],
    });

    const handlesGeo = mergeGeometries([handleLeftGeo, handleRightGeo]);
    handleLeftGeo.dispose();
    handleRightGeo.dispose();

    // 4. Hanging cord and wooden cinch toggle
    const cordCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.5, 0),
      new THREE.Vector3(0, 0.9, 0.1),
      new THREE.Vector3(0, 1.2, 0),
    ]);
    const cordGeo = new THREE.TubeGeometry(cordCurve, 16, 0.025, 8, false);

    const toggleGeo = placed(new THREE.CylinderGeometry(0.07, 0.07, 0.16, 16), {
      position: [0, 0.95, 0.08],
    });

    return {
      meshMaterial,
      strapMaterial,
      woodMaterial,
      cordMaterial,
      poufGeo: poufGeo ?? new THREE.BufferGeometry(),
      strapGeo,
      handlesGeo: handlesGeo ?? new THREE.BufferGeometry(),
      cordGeo,
      toggleGeo,
    };
  }, [color, strapColor]);

  return (
    <group name="bath-loofah-2in1">
      {/* Main Ruffled Bath Ball Pouf */}
      <group name="part-ball">
        <mesh geometry={parts.poufGeo} material={parts.meshMaterial} />
      </group>

      {/* Extended 2-in-1 Towel Back Scrubber Strap */}
      <group name="part-towel">
        <mesh geometry={parts.strapGeo} material={parts.strapMaterial} />
      </group>

      {/* Handles at ends */}
      <group name="part-handles">
        <mesh geometry={parts.handlesGeo} material={parts.strapMaterial} />
      </group>

      {/* Hanging Drawstring & Wooden Toggle */}
      <group name="part-cord">
        <mesh geometry={parts.cordGeo} material={parts.cordMaterial} />
        <mesh geometry={parts.toggleGeo} material={parts.woodMaterial} />
      </group>
    </group>
  );
}
