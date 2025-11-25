import React from "react";

const leaves = [
  {
    id: 1,
    style: {
      width: "60px",
      height: "60px",
      top: "10%",
      left: "15%",
      animationDuration: "25s",
      animationDelay: "0s",
      transform: "rotate(10deg)",
      filter: "drop-shadow(0 1px 1px rgba(0, 0, 0, 0.2))",
      opacity: 0.9,
      zIndex: 5,
    },
  },
  {
    id: 2,
    style: {
      width: "40px",
      height: "40px",
      top: "35%",
      left: "25%",
      animationDuration: "20s",
      animationDelay: "4s",
      transform: "rotate(-20deg)",
      filter: "drop-shadow(0 1px 1px rgba(0, 0, 0, 0.15))",
      opacity: 0.85,
      zIndex: 4,
    },
  },
  {
    id: 3,
    style: {
      width: "80px",
      height: "80px",
      top: "55%",
      left: "10%",
      animationDuration: "30s",
      animationDelay: "7s",
      transform: "rotate(45deg)",
      filter: "drop-shadow(0 1px 2px rgba(0, 0, 0, 0.25))",
      opacity: 0.95,
      zIndex: 6,
    },
  },
  {
    id: 4,
    style: {
      width: "70px",
      height: "70px",
      top: "70%",
      left: "35%",
      animationDuration: "22s",
      animationDelay: "2s",
      transform: "rotate(-15deg)",
      filter: "drop-shadow(0 1px 1px rgba(0, 0, 0, 0.2))",
      opacity: 0.9,
      zIndex: 5,
    },
  },
  {
    id: 5,
    style: {
      width: "50px",
      height: "50px",
      top: "15%",
      left: "50%",
      animationDuration: "28s",
      animationDelay: "5s",
      transform: "rotate(25deg)",
      filter: "drop-shadow(0 1px 1px rgba(0, 0, 0, 0.18))",
      opacity: 0.85,
      zIndex: 5,
    },
  },
  {
    id: 6,
    style: {
      width: "60px",
      height: "60px",
      top: "45%",
      left: "55%",
      animationDuration: "24s",
      animationDelay: "1s",
      transform: "rotate(-30deg)",
      filter: "drop-shadow(0 1px 1px rgba(0, 0, 0, 0.2))",
      opacity: 0.87,
      zIndex: 5,
    },
  },
  {
    id: 7,
    style: {
      width: "75px",
      height: "75px",
      top: "75%",
      left: "60%",
      animationDuration: "29s",
      animationDelay: "3s",
      transform: "rotate(35deg)",
      filter: "drop-shadow(0 1px 2px rgba(0, 0, 0, 0.22))",
      opacity: 0.9,
      zIndex: 6,
    },
  },
  {
    id: 8,
    style: {
      width: "55px",
      height: "55px",
      top: "30%",
      left: "75%",
      animationDuration: "26s",
      animationDelay: "6s",
      transform: "rotate(-10deg)",
      filter: "drop-shadow(0 1px 1px rgba(0, 0, 0, 0.18))",
      opacity: 0.8,
      zIndex: 4,
    },
  },
];

const LeavesBackground = () => (
  <>
    <style jsx>{`
      .leaves-background {
        position: absolute;
        inset: 0;
        background-color: #fefefe;
        overflow: hidden;
        z-index: 0;
        pointer-events: none;
      }
      .leaf {
        position: absolute;
        will-change: transform;
        animation-name: float;
        animation-timing-function: ease-in-out;
        animation-iteration-count: infinite;
      }
      @keyframes float {
        0%,
        100% {
          transform: translateY(0px) rotate(var(--init-rotation));
          filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.15));
        }
        50% {
          transform: translateY(-20px) rotate(calc(var(--init-rotation) + 15deg));
          filter: drop-shadow(0 5px 10px rgba(0, 0, 0, 0.2));
        }
      }
    `}</style>

    <div className="leaves-background" aria-hidden="true">
      {leaves.map(({ id, style }) => {
        return (
          <svg
            key={id}
            className="leaf"
            // Fix for TS error on custom CSS property by casting style to any
            style={{
              ...style,
              ...( { "--init-rotation": style.transform.match(/rotate\\(([^)]+)\\)/)?.[1] || "0deg" } as any ),
              animationDuration: style.animationDuration,
              animationDelay: style.animationDelay,
              opacity: style.opacity,
              zIndex: style.zIndex,
            }}
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id={`leafGradient${id}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#88B04B" />
                <stop offset="70%" stopColor="#4A771D" />
                <stop offset="100%" stopColor="#1F370D" />
              </radialGradient>
            </defs>
            <path
              d="M32 2C24 24 3 28 4 44c1 22 52 15 52-6-2-19-26-29-24-36z"
              fill={`url(#leafGradient${id})`}
              filter="url(#leafShadow)"
              style={{
                filter: "drop-shadow(0 5px 3px rgba(0,0,0,0.25))",
              }}
            />
          </svg>
        );
      })}
    </div>
  </>
);

export default LeavesBackground;
