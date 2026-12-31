"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

export const BID_DEMO = {
  src: "/demo/bid-leveling-demo.mp4",
  poster: "/demo/bid-leveling-demo.webp",
  title: "AI employee levels four electrical quotes in 58 seconds",
  description:
    "Screen recording of a 247ROI AI employee reading four electrical quotes for a made-up medical office job, finding missing scope, buried exclusions and a math error, then writing the emails to the subs.",
};

export default function DemoVideo({ caption = true }: { caption?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_0_80px_rgba(255,106,0,0.22)]">
        <video
          ref={ref}
          className="h-full w-full"
          poster={BID_DEMO.poster}
          preload="none"
          playsInline
          controls={started}
          aria-label={BID_DEMO.title}
          onPlay={() => setStarted(true)}
        >
          <source src={BID_DEMO.src} type="video/mp4" />
        </video>
        {!started ? (
          <button
            type="button"
            onClick={() => ref.current?.play()}
            className="absolute inset-0 flex items-center justify-center bg-black/25 transition hover:bg-black/10"
            aria-label={`Play video: ${BID_DEMO.title}`}
            data-track-event="cta_click"
            data-track-label="Play bid demo"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-600 text-white shadow-2xl sm:h-20 sm:w-20">
              <Play className="ml-1 h-8 w-8 fill-current" aria-hidden />
            </span>
          </button>
        ) : null}
      </div>
      {caption ? (
        <figcaption className="mt-3 text-sm text-zinc-400">
          A real AI run on a made-up job. The recording is sped up. The actual read took 58 seconds.
        </figcaption>
      ) : null}
    </figure>
  );
}
