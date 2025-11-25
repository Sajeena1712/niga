import React from "react";

const shapes = [
  { id: 1, size: 100, color: "rgba(244, 197, 66, 0.3)", top: "10%", left: "15%", delay: "0s", duration: "30s" },   // saffron
  { id: 2, size: 140, color: "rgba(251, 201, 145, 0.25)", top: "35%", left: "30%", delay: "4s", duration: "35s" }, // turmeric yellow
  { id: 3, size: 120, color: "rgba(182, 207, 157, 0.3)", top: "50%", left: "70%", delay: "2s", duration: "32s" },  // mild green
  { id: 4, size: 90,  color: "rgba(195, 152, 81, 0.4)", top: "75%", left: "50%", delay: "6s", duration: "28s" },   // soft brown
  { id: 5, size: 80,  color: "rgba(247, 239, 221, 0.35)", top: "20%", left: "80%", delay: "1s", duration: "40s" }, // warm cream
];

// Soft floating wave shapes as SVG paths
const wavePaths = [
  "M0 30 Q30 10 60 30 T120 30 T180 30 T240 30 T300 30 T360 30 V60 H0 Z",
  "M0 20 Q30 35 60 20 T120 20 T180 20 T240 20 T300 20 T360 20 V60 H0 Z"
];

const FloatingShapesBackground = () => {
  return (
    <>
      <style jsx>{`
        .background {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
          z-index: 0;
          filter: drop-shadow(0 0 20px rgba(244, 197, 66, 0.15));
          background: radial-gradient(ellipse at center, #fefae0 0%, #f2ebd2 80%);
        }
        .shape {
          position: absolute;
          border-radius: 50%;
          filter: drop-shadow(0 0 8px rgba(0,0,0,0.1));
          box-shadow:
            inset 10px 10px 15px rgba(255, 255, 255, 0.35),
            inset -8px -8px 12px rgba(0, 0, 0, 0.15);
          animation-name: floatUpDown;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          animation-direction: alternate;
        }
        @keyframes floatUpDown {
          0% { transform: translateY(0) translateX(0) translateZ(0) scale(1) }
          50% { transform: translateY(-20px) translateX(8px) translateZ(20px) scale(1.05) }
          100% { transform: translateY(0) translateX(0) translateZ(0) scale(1) }
        }
        .wave-container {
          position: absolute;
          width: 100%;
          height: 120px;
          bottom: 0;
          left: 0;
          overflow: visible;
          filter: drop-shadow(0 0 30px rgba(200, 170, 50, 0.15));
        }
        .wave {
          fill: url(#wave-gradient);
          opacity: 0.25;
          animation: waveAnimation 20s ease-in-out infinite alternate;
        }
        @keyframes waveAnimation {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50px); }
        }
      `}</style>

      <div className="background" aria-hidden="true">
        {shapes.map(({ id, size, color, top, left, delay, duration }) => (
          <div
            key={id}
            className="shape"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              backgroundColor: color,
              top: top,
              left: left,
              animationDuration: duration,
              animationDelay: delay,
              boxShadow: `inset 10px 10px 20px rgba(255 255 255 / 0.5),
                          inset -10px -10px 20px rgba(0 0 0 / 0.1),
                          0 8px 15px rgba(0 0 0 / 0.12),
                          0 0 15px ${color}`
            }}
          />
        ))}
        <svg
          className="wave-container"
          viewBox="0 0 360 60"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="wave-gradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(244, 197, 66, 0.5)" />
              <stop offset="100%" stopColor="rgba(195, 152, 81, 0.2)" />
            </linearGradient>
          </defs>
          {wavePaths.map((d, i) => (
            <path
              key={i}
              className="wave"
              d={d}
              style={{ animationDuration: `${20 + i * 7}s`, animationDelay: `${i * 5}s` }}
            />
          ))}
        </svg>
      </div>
    </>
  );
};

export default FloatingShapesBackground;
