"use client";
import React, { useRef } from "react";

export default function HeroVideo() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div className="banner-area style-3">
      <div className="circle-drop-shadow"></div>
      <div className="!w-full !max-w-none py-00 my-100">
        <section ref={ref}>
          <div
            style={{
              position: "sticky",
              top: 0,
              width: "100%",
              height: "100%",
              overflow: "hidden",
              zIndex: 0,
            }}
          >
            <video
              autoPlay
              loop
              playsInline
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            >
              <source src="/video/website.mp4" type="video/mp4" />
            </video>
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(0, 0, 0, 0)",
                zIndex: 1,
              }}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
