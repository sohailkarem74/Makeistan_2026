"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProductImageSliderProps {
  images: string[];
  alt: string;
  sizes: string;
  /** When set, clicking (not swiping) the photo opens this page. */
  href?: string;
  showThumbnails?: boolean;
  priority?: boolean;
  /** Smaller arrows and dots, for small cards. */
  compact?: boolean;
  className?: string;
}

const SWIPE_DISTANCE = 50;
const SWIPE_VELOCITY = 400;

export default function ProductImageSlider({
  images,
  alt,
  sizes,
  href,
  showThumbnails = false,
  priority = false,
  compact = false,
  className,
}: ProductImageSliderProps) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const draggedRef = useRef(false);
  const x = useMotionValue(0);
  const [index, setIndex] = useState(0);
  const hasMany = images.length > 1;
  const arrowClass = cn(
    "absolute top-1/2 inline-flex -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-md transition-opacity disabled:opacity-0",
    compact ? "h-7 w-7" : "h-10 w-10"
  );

  const goTo = (next: number) => {
    const target = Math.min(Math.max(next, 0), images.length - 1);
    setIndex(target);
    animate(x, -target * (frameRef.current?.offsetWidth ?? 0), {
      duration: prefersReducedMotion ? 0 : 0.4,
      ease: [0.22, 1, 0.36, 1],
    });
  };

  // Keep the current photo aligned when the frame changes size.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(() => x.set(-index * frame.offsetWidth));
    observer.observe(frame);
    return () => observer.disconnect();
  }, [index, x]);

  return (
    <div role="group" aria-roledescription="carousel" aria-label={`${alt} photos`}>
      <div ref={frameRef} className={cn("relative aspect-square overflow-hidden bg-white", className)}>
        <motion.div
          className={cn("flex h-full transition-none!", hasMany && "cursor-grab active:cursor-grabbing", !hasMany && href && "cursor-pointer")}
          style={{ x }}
          drag={hasMany ? "x" : false}
          dragConstraints={frameRef}
          dragElastic={0.15}
          dragMomentum={false}
          onPointerDown={() => {
            draggedRef.current = false;
          }}
          onDragStart={() => {
            draggedRef.current = true;
          }}
          onDragEnd={(_, { offset, velocity }) => {
            if (offset.x < -SWIPE_DISTANCE || velocity.x < -SWIPE_VELOCITY) goTo(index + 1);
            else if (offset.x > SWIPE_DISTANCE || velocity.x > SWIPE_VELOCITY) goTo(index - 1);
            else goTo(index);
          }}
          onClick={() => {
            if (href && !draggedRef.current) router.push(href);
          }}
        >
          {images.map((src, i) => (
            <div key={src} className="relative h-full w-full shrink-0" aria-hidden={i !== index}>
              <Image
                src={src}
                alt={hasMany ? `${alt} – photo ${i + 1}` : alt}
                fill
                sizes={sizes}
                priority={priority && i === 0}
                draggable={false}
                className="select-none object-cover"
              />
            </div>
          ))}
        </motion.div>

        {hasMany && (
          <>
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label="Previous photo"
              className={cn(arrowClass, compact ? "left-1.5" : "left-3")}
            >
              <ChevronLeft className={compact ? "h-4 w-4" : "h-5 w-5"} strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={index === images.length - 1}
              aria-label="Next photo"
              className={cn(arrowClass, compact ? "right-1.5" : "right-3")}
            >
              <ChevronRight className={compact ? "h-4 w-4" : "h-5 w-5"} strokeWidth={1.75} />
            </button>
            <div className={cn("pointer-events-none absolute inset-x-0 flex justify-center", compact ? "bottom-2 gap-1" : "bottom-4 gap-1.5")} aria-hidden>
              {images.map((src, i) => (
                <span
                  key={src}
                  className={cn(
                    "rounded-full transition-all! duration-300! motion-reduce:transition-none!",
                    compact ? "h-1.5" : "h-2",
                    i === index ? "bg-brand" : "bg-foreground/25",
                    i === index ? (compact ? "w-4" : "w-6") : compact ? "w-1.5" : "w-2"
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {showThumbnails && hasMany && (
        <div className="flex gap-3 border-t border-border p-4">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-pressed={i === index}
              className={cn(
                "relative h-16 w-16 overflow-hidden rounded-xl border-2 bg-white transition-colors",
                i === index ? "border-brand" : "border-border hover:border-foreground/30"
              )}
            >
              <Image src={src} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
