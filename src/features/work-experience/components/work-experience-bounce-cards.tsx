// ponytail: measured wrapper that adapts ReactBits BounceCards to a timeline panel
import { useLayoutEffect, useRef, useState } from "react";
import BounceCards from "@/shared/ui/bounce-cards/bounce-cards";
import type { WorkExperienceImage } from "../types";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

interface WorkExperienceBounceCardsProps {
  images: WorkExperienceImage[];
  alt: string;
  fallbackInitial: string;
}

export function WorkExperienceBounceCards({
  images,
  alt,
  fallbackInitial,
}: WorkExperienceBounceCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(400);

  useLayoutEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      setWidth(clamp(entry.contentRect.width, 280, 440));
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const cards = images.slice(0, 6).map((image, index) => ({
    src: image.image_url,
    alt: `${alt} photo ${index + 1}`,
  }));

  if (cards.length === 0) {
    return (
      <div
        ref={containerRef}
        className="flex w-full max-w-[440px] items-center justify-center"
        style={{ height: Math.round(width * 0.82) }}
      >
        <div className="relative flex h-full w-full items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute h-[78%] w-[62%] rotate-[-8deg] rounded-[22px] border-[6px] border-white bg-neutral-100 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)]"
          />
          <div
            aria-hidden="true"
            className="absolute h-[78%] w-[62%] rotate-[8deg] rounded-[22px] border-[6px] border-white bg-neutral-100 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)]"
          />
          <div
            aria-label={`${alt} — no photos yet`}
            className="relative z-10 flex h-[78%] w-[62%] flex-col items-center justify-center gap-2 rounded-[22px] border-[6px] border-white bg-gradient-to-br from-white to-neutral-100 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.4)]"
          >
            <span className="text-4xl font-medium text-neutral-300">
              {fallbackInitial}
            </span>
            <span className="text-xs tracking-[-0.01em] text-neutral-400">
              No photos yet
            </span>
          </div>
        </div>
      </div>
    );
  }

  const cardSize = Math.round(width * 0.44);
  const spread = Math.round(cardSize * 0.36);

  return (
    <div
      ref={containerRef}
      className="flex w-full max-w-[440px] items-center justify-center"
    >
      <BounceCards
        images={cards}
        containerWidth={width}
        containerHeight={Math.round(width * 0.82)}
        cardSize={cardSize}
        spread={spread}
        rotation={10}
        arc={18}
        animationDelay={0.15}
        animationStagger={0.06}
        bounciness={0.6}
        enableHover
        pushDistance={Math.round(cardSize * 0.9)}
        hoverScale={1.06}
        borderWidth={6}
        borderColor="#ffffff"
        radius={22}
        shadow
      />
    </div>
  );
}
