"use client";

import { useState, useRef } from "react";
import type { PointerEvent } from "react";

type Point = [number, number, number];
type Panel = { points: Point[]; fill: string; detail?: boolean };
const panels: Panel[] = [];
const skins = [
  "#b8bdbe",
  "#c9cdce",
  "#d3d6d6",
  "#b2b7b8",
  "#989fa1",
  "#92999b",
];

// Ring stations form closed shells with visible transverse panel seams.
function shell(
  stations: Point[],
  offset: number,
  height: number,
  canopy = false,
) {
  const rings = stations.map(([x, width, radius]) =>
    Array.from({ length: 12 }, (_, i): Point => {
      const angle = (i * Math.PI) / 6;
      return [
        x,
        offset + width * Math.cos(angle),
        height + radius * Math.sin(angle),
      ];
    }),
  );
  for (let i = 1; i < rings.length; i++) {
    for (let j = 0; j < 12; j++) {
      const k = (j + 1) % 12;
      panels.push({
        points: [rings[i - 1][j], rings[i - 1][k], rings[i][k], rings[i][j]],
        fill: canopy
          ? ["#737e82", "#869195", "#a0aaad"][j % 3]
          : skins[Math.floor(j / 2)],
        detail: true,
      });
    }
  }
  panels.push({ points: rings[rings.length - 1], fill: "#586064" });
}

for (const side of [-1, 1]) {
  const plate = (points: Point[], fill: string) =>
    panels.push({
      points: points.map(([x, y, z]): Point => [x, y * side, z]),
      fill,
    });
  plate(
    [
      [-61, 0, 0],
      [12, 26, 1],
      [73, 70, 0],
      [80, 70, 0],
      [78, 5, 0],
    ],
    "#c2c7c8",
  );
  plate(
    [
      [14, 23, 1.2],
      [68, 60, 0.4],
      [67, 49, 0.6],
      [33, 25, 1.2],
    ],
    "#cdd0d1",
  );
  plate(
    [
      [61, 30, 1],
      [73, 65, 0.5],
      [79, 66, 0.5],
      [77, 31, 1],
    ],
    "#aeb4b6",
  );
  shell(
    [
      [-19, 0, 0],
      [-4, 6, 6],
      [2, 7, 7],
      [21, 8, 8],
      [54, 8, 8],
      [72, 7, 7],
      [79, 6, 6],
    ],
    side * 26,
    4,
  );
  plate(
    [
      [37, 27, 8],
      [68, 37, 31],
      [79, 39, 32],
      [70, 29, 8],
    ],
    "#aeb4b6",
  );
  plate(
    [
      [62, 35, 25],
      [75, 37, 26],
      [76, 38, 28],
      [65, 36, 28],
    ],
    "#a93935",
  );
}
shell(
  [
    [-112, 0.2, 0.2],
    [-81, 3, 2],
    [-62, 6, 5],
    [-42, 9, 8],
    [-17, 10, 9],
    [14, 10, 8],
    [49, 8, 6],
    [79, 3, 2],
    [89, 0.3, 0.3],
  ],
  0,
  3,
);
shell(
  [
    [-71, 0.3, 0.3],
    [-59, 3.4, 6],
    [-51, 4.5, 8],
    [-45, 4.6, 7],
    [-36, 2, 3],
  ],
  0,
  8,
);

const views = [
  { name: "Plan", yaw: 0, pitch: Math.PI / 2 },
  { name: "Oblique", yaw: -0.55, pitch: 0.8 },
  { name: "Profile", yaw: 0, pitch: 0.02 },
];

export default function AircraftDrawing() {
  const [angle, setAngle] = useState(views[0]);
  const drag = useRef<{
    x: number;
    y: number;
    yaw: number;
    pitch: number;
  } | null>(null);
  const rotate = ([x, y, z]: Point) => {
    const across = x * Math.cos(angle.yaw) - y * Math.sin(angle.yaw);
    const back = x * Math.sin(angle.yaw) + y * Math.cos(angle.yaw);
    return [
      across,
      back * Math.sin(angle.pitch) - z * Math.cos(angle.pitch),
      back * Math.cos(angle.pitch) + z * Math.sin(angle.pitch),
    ];
  };
  const bounds = panels.flatMap((panel) => panel.points.map(rotate));
  const xs = bounds.map((p) => p[0]);
  const ys = bounds.map((p) => p[1]);
  const left = Math.min(...xs),
    right = Math.max(...xs);
  const top = Math.min(...ys),
    bottom = Math.max(...ys);
  const scale = Math.min(2.8, 530 / (right - left), 252 / (bottom - top));
  const project = (p: Point) => {
    const [x, y, z] = rotate(p);
    return [
      310 + scale * (x - (right + left) / 2),
      175 + scale * (y - (top + bottom) / 2),
      z,
    ];
  };
  const cockpit = project([-55, 0, 14]);
  const fin = project([69, -36, 30]);
  const faces = panels
    .map((panel, id) => {
      const points = panel.points.map(project);
      return {
        ...panel,
        id,
        depth: points.reduce((a, p) => a + p[2], 0) / points.length,
        coords: points
          .map((p) =>
            p
              .slice(0, 2)
              .map((n) => n.toFixed(2))
              .join(","),
          )
          .join(" "),
      };
    })
    .sort((a, b) => a.depth - b.depth);
  function move(event: PointerEvent<SVGSVGElement>) {
    if (!drag.current) return;
    const { x, y, yaw, pitch } = drag.current;
    setAngle({
      name: "Custom",
      yaw: yaw + (event.clientX - x) * 0.009,
      pitch: Math.max(
        0,
        Math.min(Math.PI / 2, pitch + (event.clientY - y) * 0.009),
      ),
    });
  }
  return (
    <figure className="aircraftSheet">
      <figcaption>
        <strong>Experimental aircraft</strong>
        <span>General arrangement · NTS</span>
      </figcaption>
      <svg
        className="aircraftPlot"
        viewBox="0 0 620 350"
        role="img"
        aria-label={`Research aircraft engineering drawing, ${angle.name} view`}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = {
            x: event.clientX,
            y: event.clientY,
            yaw: angle.yaw,
            pitch: angle.pitch,
          };
        }}
        onPointerMove={move}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
      >
        <g stroke="currentColor" opacity=".27" strokeWidth=".8" fill="none">
          <path d="M20 175H600 M310 18V332" strokeDasharray="12 4 2 4" />
          <path d="M14 26h24m-12-12v24 M582 26h24m-12-12v24 M14 324h24m-12-12v24 M582 324h24m-12-12v24" />
        </g>
        {angle.name === "Plan" ? <PlanDrawing /> : (
        <g className="airframe" stroke="#344450" strokeLinejoin="round">
          {faces.map((f) => (
            <polygon
              key={f.id}
              points={f.coords}
              fill={f.fill}
              strokeWidth={f.detail ? 0.56 : 1.1}
            />
          ))}
        </g>)}
        {angle.name === "Oblique" && (
          <g className="drawingNotes">
            <path d={`M${cockpit[0]} ${cockpit[1]} L100 125 H48`} />
            <text x="48" y="118">
              CANOPY
            </text>
            <path d={`M${fin[0]} ${fin[1]} L470 30 H545`} />
            <text x="470" y="24">
              TAIL FIN
            </text>
          </g>
        )}
      </svg>
      <div className="viewBar" role="group" aria-label="Aircraft projection">
        {views.map((v) => (
          <button
            type="button"
            key={v.name}
            aria-pressed={angle.name === v.name}
            onClick={() => setAngle(v)}
          >
            {v.name}
          </button>
        ))}
        <span>Drag to rotate</span>
      </div>
    </figure>
  );
}

function PlanDrawing() {
  return (
    <g className="planDrawing" fill="none" stroke="currentColor" strokeWidth=".85">
      <defs>
        <pattern id="hatch" patternUnits="userSpaceOnUse" width="4" height="4">
          <path d="M0 4 4 0" strokeWidth=".55" />
        </pattern>
        <marker id="arrow" orient="auto-start-reverse" markerWidth="9" markerHeight="7" refX="8" refY="3.5">
          <path d="M0 0 9 3.5 0 7Z" fill="currentColor" stroke="none"/>
        </marker>
      </defs>
      {[-1, 1].map(side => (
        <g key={side} transform={`translate(0 175) scale(1 ${side})`}>
          <path className="skin" d="M60 0 Q107 14 177 20 L285 45 475 137 493 137 488 71 503 21 525 0Z"/>
          <path d="M100 0 Q167 25 266 17 L405 15 510 0 M168 18 288 40 477 131H493 M320 61 487 71 M367 85 490 97 M420 110 492 119 M442 121 440 74 481 75 485 129Z"/>
          <path fill="url(#hatch)" d="M453 79 481 81 483 96 454 93Z M454 97 484 100 486 118 455 114Z"/>
          <path d="M203 17V26 M233 18V33 M267 17V40 M310 17V55 M364 16V81 M404 16V101 M431 12V112" strokeDasharray="3 2"/>
          <path className="skin" d="M247 51 290 42 Q351 31 458 36 L498 40 515 43V59L498 62 458 66 Q351 71 290 60Z"/>
          <path fill="url(#hatch)" d="M286 42 299 40V62L286 60Z M482 39 511 43V59L482 63Z"/>
          <path d="M246 51H528 M315 38V64 M329 37V65 M389 35V67 M464 37V65 M499 41V61 M302 47H480 M302 55H480"/>
          <path className="skin" d="M400 51 479 65 498 65 460 55Z"/>
          <path className="redLine" d="M464 61 480 63"/>
          <path d="M65 0 Q154 16 277 13 L429 9 516 0 M151 0V10 M180 0V11 M214 0V12 M252 0V13 M287 0V13 M331 0V12 M391 0V10 M444 0V8"/>
          <path d="M277 4H304V9H277Z M346 3H374V8H346Z M197 16 287 34" strokeWidth=".55"/>
        </g>
      ))}
      <path d="M32 175H565" strokeDasharray="17 3 2 3"/>
      <path d="M119 175 Q149 158 193 175 Q149 192 119 175Z" fill="url(#hatch)"/>
      <path d="M141 169V181 M157 168V182 M57 175H72" strokeWidth="2"/>
      <g strokeWidth=".65">
        <path d="M60 162V14 M525 162V14 M500 38H579 M500 312H579"/>
        <path d="M60 22H525 M570 38V312" markerStart="url(#arrow)" markerEnd="url(#arrow)"/>
      </g>
      <g className="drawingNotes" stroke="none">
        <text x="263" y="16">LENGTH</text>
        <text transform="translate(584 203) rotate(-90)">SPAN</text>
        <path d="M151 175 99 110H44 M261 124 226 68H177 M396 226 320 291H193"/>
        <text x="44" y="103">CANOPY</text>
        <text x="177" y="61">INLET SPIKE</text>
        <text x="193" y="284">ENGINE NACELLE</text>
      </g>
    </g>
  );
}
