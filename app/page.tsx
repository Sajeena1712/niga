"use client";

import Image from "next/image";
import { useRef } from "react";
import HomeSection from "@/components/HomeSection";

export default function HomePage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handlePlay = () => videoRef.current?.play();

  return (
    <>
      <main className="w-full bg-white">
        <section className="relative w-full mt-0 pt-0 overflow-hidden">
          {/* VIDEO BACKGROUND */}
          <video
            ref={videoRef}
            src="/video.mp4"
            controls
            className="absolute inset-0 w-full h-[450px] object-cover"
          />

          {/* FOREGROUND */}
          <div className="relative z-10 flex h-[450px]">
            {/* LEFT PANEL (GRADIENT) */}
            <div className="w-[75%] h-full relative">
              <svg width="0" height="0">
                <defs>
                  <clipPath id="leftCurve" clipPathUnits="objectBoundingBox">
                    <path
                      d="
                        M0,0
                        L0.70,0
                        C0.60,0.25 0.60,0.75 0.70,1
                        L0,1
                        Z
                      "
                    />
                  </clipPath>
                </defs>
              </svg>

              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to right, #ffb3b3, #ffe9b5, #a8f5d7, #b8f0ff)",
                  clipPath: "url(#leftCurve)",
                }}
              >
                <div className="p-10 relative z-20">
                  <Image
                    src="/logo.png"
                    width={180}
                    height={80}
                    alt="Priyems"
                  />

                  <h1 className="text-4xl font-extrabold text-blue-800 mt-4">
                    AS GOOD AS IT GETS!
                  </h1>

                  <p className="mt-4 text-lg text-gray-800 max-w-md leading-relaxed">
                    We make fresh products and deliver them with care. All-natural,
                    no preservatives.
                  </p>

                  <button
                    onClick={handlePlay}
                    className="mt-6 flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow"
                  >
                    <span className="h-10 w-10 flex items-center justify-center bg-blue-600 text-white rounded-full">
                      ▶
                    </span>
                    <span className="text-blue-700 font-semibold">
                      Play Our Story
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE (VIDEO) */}
            <div className="flex-1" />
          </div>
        </section>
      </main>

      {/* Insert new Home Section here */}
      <HomeSection />
    </>
  );
}

