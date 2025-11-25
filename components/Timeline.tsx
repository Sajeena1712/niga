import React from "react";

type Milestone = { year: string | number; milestone: string };
type Props = { milestones?: Milestone[] };

export default function Timeline({ milestones = [] }: Props) {
  return (
    <div className="flex flex-col space-y-8">
      <div className="flex justify-between items-center mb-6 px-4">
        {milestones.map((m) => (
          <div key={String(m.year)} className="flex flex-col items-center relative">
            {/* 3D milestone badge */}
            <div className="glass-card flex flex-col items-center justify-center w-20 h-20 rounded-full shadow-lg bg-gradient-to-br from-yellow-50 to-yellow-100 text-green-700 font-bold text-lg select-none relative drop-shadow-md" style={{
              filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.1))",
              boxShadow: "inset 6px 6px 10px #f9e79f, inset -6px -6px 10px #fffbea",
              transformStyle: "preserve-3d",
              transform: "perspective(600px) rotateX(15deg) rotateY(-15deg)"
            }}>
              {m.year}
              <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-yellow-400 shadow-lg animate-pulse" />
              {/* Floating decorative shape */}
              <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-yellow-200 opacity-40 blur-xl animate-[float_3s_ease-in-out_infinite]" />
            </div>
            {/* Milestone text */}
            <p className="mt-3 max-w-xs text-center text-gray-700 font-semibold drop-shadow-sm select-text">{m.milestone}</p>
          </div>
        ))}
      </div>
      {/* Timeline bar */}
      <div className="relative mx-12 h-1 bg-gradient-to-r from-green-400 via-yellow-300 to-green-400 rounded-full shadow-inner" />
    </div>
  );
}
