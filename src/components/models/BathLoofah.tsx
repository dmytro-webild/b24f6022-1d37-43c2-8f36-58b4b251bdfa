"use client";

import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { useParts, placed } from "@/components/kit/codeModel";

type BathLoofahProps = {
  color?: string;
  strapColor?: string;
  woodColor?: string;
  cordColor?: string;
};

function createRuffledRibbon(
  radius: number,
  phi: number,
  theta: number,
  roll: number,
  width = 0.35,
  arcLength = Math.PI * 1.15,
  ruffleAmp = 0.1,
  ruffleFreq = 6
): THREE.BufferGeometry {
  const widthSegments = 6;
  const lengthSegments = 32;
  const geo = new THREE.PlaneGeometry(width, 1, widthSegments, lengthSegments);
  const posAttr = geo.attributes.position;

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const u = x / (width / 2); // -1 to +1
    const v = y + 0.5; // 0 to 1

    const angle = (v - 0.5) * arcLength;
    const baseR = radius;

    // Ruffle displacements along edges and surface wave
    const edgeRuffle = Math.sin(v * ruffleFreq * Math.PI * 2) * ruffleAmp * u;
    const waveRuffle = Math.cos(v * ruffleFreq * Math.PI * 1.4) * ruffleAmp * 0.45;

    const r = baseR + waveRuffle;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    const pz = x + edgeRuffle;

    posAttr.setXYZ(i, px, py, pz);
  }

  geo.computeVertexNormals();

  return placed(geo, {
    rotation: [phi, theta, roll],
  });
}

export default function BathLoofah({
  color = "#688b72", // Soft Matcha Mint
  strapColor = "#84a38d",
  woodColor = "#c8a782",
  cordColor = "#f2efe9",
}: BathLoofahProps) {
  const parts = useParts(() => {
    // Materials with realistic translucency, roughness and named finishes for stage compatibility
    const meshMaterial = new THREE.MeshPhysicalMaterial({
      name: "paint",
      color: new THREE.Color(color),
      roughness: 0.36,
      metalness: 0.02,
      transmission: 0.22, // Soft nylon mesh translucency
      opacity: 0.94,
      transparent: true,
      clearcoat: 0.2,
      clearcoatRoughness: 0.25,
      side: THREE.DoubleSide,
    });

    const strapMaterial = new THREE.MeshStandardMaterial({
      name: "trim",
      color: new THREE.Color(strapColor),
      roughness: 0.65,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });

    const pipingMaterial = new THREE.MeshStandardMaterial({
      name: "trim",
      color: new THREE.Color(strapColor).getHSL({ h: 0, s: 0, l: 0 })
        ? new THREE.Color(strapColor)
        : new THREE.Color(strapColor),
      roughness: 0.5,
      metalness: 0.03,
    });

    const woodMaterial = new THREE.MeshStandardMaterial({
      name: "plastic",
      color: new THREE.Color(woodColor),
      roughness: 0.48,
      metalness: 0.05,
    });

    const cordMaterial = new THREE.MeshStandardMaterial({
      name: "rubber",
      color: new THREE.Color(cordColor),
      roughness: 0.82,
      metalness: 0.0,
    });

    // 1. Build voluminous, fluffy ruffled mesh bath pouf (loofah ball center)
    const ribbonGeometries: THREE.BufferGeometry[] = [];

    // Inner core sphere for visual density
    const coreGeo = new THREE.IcosahedronGeometry(0.38, 3);
    const corePos = coreGeo.attributes.position;
    for (let i = 0; i < corePos.count; i++) {
      const vx = corePos.getX(i);
      const vy = corePos.getY(i);
      const vz = corePos.getZ(i);
      const noise = 1 + Math.sin(vx * 10 + vy * 8) * 0.08;
      corePos.setXYZ(i, vx * noise, vy * noise, vz * noise);
    }
    coreGeo.computeVertexNormals();
    ribbonGeometries.push(coreGeo);

    // Inner ruffled ribbon layer (16 flounces)
    const innerCount = 16;
    for (let i = 0; i < innerCount; i++) {
      const phi = (i / innerCount) * Math.PI * 2;
      const theta = ((i * 1.618033) % 1) * Math.PI - Math.PI / 2;
      const roll = i * 0.5;
      const rib = createRuffledRibbon(0.44, phi, theta, roll, 0.28, Math.PI * 1.1, 0.08, 5);
      ribbonGeometries.push(rib);
    }

    // Outer ruffled ribbon layer (26 flounces)
    const outerCount = 26;
    for (let i = 0; i < outerCount; i++) {
      const phi = (i / outerCount) * Math.PI * 2 + 0.2;
      const theta = ((i * 2.236) % 1) * Math.PI - Math.PI / 2;
      const roll = i * 0.75 + 0.3;
      const rib = createRuffledRibbon(0.62, phi, theta, roll, 0.38, Math.PI * 1.2, 0.13, 6.5);
      ribbonGeometries.push(rib);
    }

    // Diagonal accent flounces (12 flounces)
    const diagCount = 12;
    for (let i = 0; i < diagCount; i++) {
      const phi = (i / diagCount) * Math.PI * 2 + 0.7;
      const theta = (i / diagCount) * Math.PI - Math.PI / 2;
      const roll = Math.PI / 4 + i * 0.4;
      const rib = createRuffledRibbon(0.54, phi, theta, roll, 0.34, Math.PI * 1.15, 0.1, 5.5);
      ribbonGeometries.push(rib);
    }

    const poufGeo = mergeGeometries(
      ribbonGeometries.map((g) => (g.index ? g.toNonIndexed() : g))
    );
    ribbonGeometries.forEach((g) => g.dispose());

    // 2. Extended Back Scrubber Towel Strap (S-curve path)
    const curvePoints = [
      new THREE.Vector3(-1.9, -0.32, 0.2),
      new THREE.Vector3(-1.25, -0.12, -0.12),
      new THREE.Vector3(-0.6, -0.04, -0.18),
      new THREE.Vector3(0, 0, -0.12),
      new THREE.Vector3(0.6, 0.04, -0.18),
      new THREE.Vector3(1.25, 0.12, -0.12),
      new THREE.Vector3(1.9, 0.32, 0.2),
    ];
    const path = new THREE.CatmullRomCurve3(curvePoints);

    // Contoured towel profile shape
    const strapShape = new THREE.Shape();
    const w = 0.31;
    const h = 0.025;
    const r = 0.01;
    strapShape.moveTo(-w + r, -h);
    strapShape.lineTo(w - r, -h);
    strapShape.quadraticCurveTo(w, -h, w, -h + r);
    strapShape.lineTo(w, h - r);
    strapShape.quadraticCurveTo(w, h, w - r, h);
    strapShape.lineTo(-w + r, h);
    strapShape.quadraticCurveTo(-w, h, -w, h - r);
    strapShape.lineTo(-w, -h + r);
    strapShape.quadraticCurveTo(-w, -h, -w + r, -h);

    const strapGeo = new THREE.ExtrudeGeometry(strapShape, {
      steps: 80,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 3,
      extrudePath: path,
    });

    // Towel border piping along top and bottom edges
    const topEdgePoints = curvePoints.map((p) => new THREE.Vector3(p.x, p.y + 0.3, p.z));
    const bottomEdgePoints = curvePoints.map((p) => new THREE.Vector3(p.x, p.y - 0.3, p.z));

    const topPipingGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(topEdgePoints), 60, 0.022, 8, false);
    const bottomPipingGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(bottomEdgePoints), 60, 0.022, 8, false);

    const pipingGeo = mergeGeometries([
      topPipingGeo.index ? topPipingGeo.toNonIndexed() : topPipingGeo,
      bottomPipingGeo.index ? bottomPipingGeo.toNonIndexed() : bottomPipingGeo,
    ]);
    topPipingGeo.dispose();
    bottomPipingGeo.dispose();

    // 3. Stitched Handle Cuffs & Woven End Loop Handles
    const cuffLeft = placed(new THREE.BoxGeometry(0.12, 0.68, 0.08), {
      position: [-1.9, -0.32, 0.2],
      rotation: [0, 0, 0.3],
    });
    const cuffRight = placed(new THREE.BoxGeometry(0.12, 0.68, 0.08), {
      position: [1.9, 0.32, 0.2],
      rotation: [0, 0, 0.3],
    });

    const handleLeft = placed(new THREE.TorusGeometry(0.25, 0.038, 16, 32), {
      position: [-2.12, -0.38, 0.2],
      rotation: [0, Math.PI / 2, 0.3],
    });
    const handleRight = placed(new THREE.TorusGeometry(0.25, 0.038, 16, 32), {
      position: [2.12, 0.38, 0.2],
      rotation: [0, Math.PI / 2, 0.3],
    });

    const cuffsGeo = mergeGeometries([
      cuffLeft.index ? cuffLeft.toNonIndexed() : cuffLeft,
      cuffRight.index ? cuffRight.toNonIndexed() : cuffRight,
    ]);
    const handlesGeo = mergeGeometries([
      handleLeft.index ? handleLeft.toNonIndexed() : handleLeft,
      handleRight.index ? handleRight.toNonIndexed() : handleRight,
    ]);
    cuffLeft.dispose();
    cuffRight.dispose();
    handleLeft.dispose();
    handleRight.dispose();

    // 4. Hanging Braided Cord Loop & Turned Wooden Cinch Toggle
    const cordPoints = [
      new THREE.Vector3(0, 0.25, 0),
      new THREE.Vector3(-0.06, 0.65, 0.08),
      new THREE.Vector3(0, 1.18, 0.02),
      new THREE.Vector3(0.06, 0.65, -0.04),
      new THREE.Vector3(0, 0.25, 0),
    ];
    const cordPath = new THREE.CatmullRomCurve3(cordPoints);
    const cordGeo = new THREE.TubeGeometry(cordPath, 32, 0.02, 10, true);

    const toggleGeo = placed(new THREE.CylinderGeometry(0.075, 0.075, 0.18, 20), {
      position: [0, 0.88, 0.04],
      rotation: [0.1, 0, 0],
    });

    return {
      meshMaterial,
      strapMaterial,
      pipingMaterial,
      woodMaterial,
      cordMaterial,
      poufGeo: poufGeo ?? new THREE.BufferGeometry(),
      strapGeo,
      pipingGeo: pipingGeo ?? new THREE.BufferGeometry(),
      cuffsGeo: cuffsGeo ?? new THREE.BufferGeometry(),
      handlesGeo: handlesGeo ?? new THREE.BufferGeometry(),
      cordGeo,
      toggleGeo,
    };
  }, [color, strapColor, woodColor, cordColor]);

  return (
    <group name="bath-loofah-2in1">
      {/* Central Fluffy Bath Ball Loofah Pouf */}
      <group name="part-ball">
        <mesh geometry={parts.poufGeo} material={parts.meshMaterial} />
      </group>

      {/* Extended 2-in-1 Towel Back Scrubber Strap */}
      <group name="part-towel">
        <mesh geometry={parts.strapGeo} material={parts.strapMaterial} />
        <mesh geometry={parts.pipingGeo} material={parts.pipingMaterial} />
      </group>

      {/* End Cuffs & Dual Woven Loop Handles */}
      <group name="part-handles">
        <mesh geometry={parts.cuffsGeo} material={parts.strapMaterial} />
        <mesh geometry={parts.handlesGeo} material={parts.strapMaterial} />
      </group>

      {/* Hanging Cord & Wooden Cinch Toggle */}
      <group name="part-cord">
        <mesh geometry={parts.cordGeo} material={parts.cordMaterial} />
        <mesh geometry={parts.toggleGeo} material={parts.woodMaterial} />
      </group>
    </group>
  );
}
