"use client";
import { useState } from "react";
import { operatingLayers } from "@/content/corporate";

function Block({ x, y, h }: { x: number; y: number; h: number }) {
  return (
    <g stroke="#8dbfa2" strokeWidth=".9">
      <path fill="#244d39" d={`M${x} ${y - h}l16 -8 16 8 -16 8z`} />
      <path fill="#122d20" d={`M${x} ${y - h}l16 8v${h}l-16 -8z`} />
      <path fill="#0d2117" d={`M${x + 16} ${y - h + 8}l16 -8v${h}l-16 8z`} />
    </g>
  );
}
export default function OperatingMap() {
  const [active, setActive] = useState(0);
  return (
    <figure className="architecture">
      <div className="diagram-top">
        <span>Operating architecture</span>
        <span className="diagram-key">Concept model</span>
      </div>
      <div className="diagram-stage">
        <svg viewBox="0 0 480 370" aria-hidden="true">
          <defs>
            <pattern
              id="mesh"
              width="22"
              height="11"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 0l22 11M22 0L0 11"
                stroke="#779e83"
                strokeWidth=".65"
                opacity=".48"
              />
            </pattern>
            <pattern
              id="ticks"
              width="15"
              height="15"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r=".75" fill="#639074" opacity=".36" />
            </pattern>
          </defs>
          <rect width="480" height="370" fill="url(#ticks)" />
          <g stroke="#385843" fill="none" strokeDasharray="3 5">
            <path d="M176 20v330M57 87v213M294 87v217" />
            <path d="M20 320l160-80 146 73M20 326l160-80 146 73" />
          </g>
          {[4, 3, 2, 1, 0].map((i) => {
            const y = 78 + i * 49;
            const highlight = i === active;
            const points = `48,${y} 176,${y - 60} 304,${y} 176,${y + 60}`;
            return (
              <g key={i} className={highlight ? "layer highlighted" : "layer"}>
                <path
                  d={`M48 ${y}l128 60 128 -60v7l-128 60 -128 -60z`}
                  fill="#102b1d"
                  stroke="#577963"
                />
                <polygon
                  points={points}
                  fill={highlight ? "#1d452d" : "#172a20"}
                  stroke={highlight ? "#91dfad" : "#739982"}
                  strokeWidth="1.2"
                />
                <polygon points={points} fill="url(#mesh)" />
                {i === 0 && (
                  <g>
                    <Block x={125} y={80} h={17} />
                    <Block x={149} y={67} h={25} />
                    <Block x={173} y={56} h={15} />
                    <Block x={176} y={84} h={26} />
                    <Block x={203} y={72} h={12} />
                  </g>
                )}
                {i === 2 && (
                  <path
                    d={`M93 ${y}l45 -21 55 26 63 -29`}
                    stroke="#00ff66"
                    fill="none"
                    strokeWidth="2"
                  />
                )}
                <path
                  className="signal"
                  d={`M299 ${y}h16l9 -9h14`}
                  fill="none"
                  stroke={highlight ? "#00ff66" : "#647d6b"}
                />
                <circle
                  cx="299"
                  cy={y}
                  r="2.3"
                  fill={highlight ? "#00ff66" : "#8eab94"}
                />
              </g>
            );
          })}
        </svg>
        <div
          className="layer-controls"
          role="group"
          aria-label="Explore operating layers"
        >
          {operatingLayers.map(([name], i) => (
            <button
              key={name}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <figcaption aria-live="polite">
        <strong>{operatingLayers[active][0]}</strong>
        <span>{operatingLayers[active][1]}</span>
      </figcaption>
    </figure>
  );
}
