"use client";

import { animate, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useState, type PointerEvent } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

// Where the tape sits inside the photo, in pixels of the photo.
const PHOTO = { width: 1774, height: 887 };
const TAPE = { x: 109, y: 56, width: 1550, height: 777 };
const DEPTH = 46;

const pctX = (px: number) => `${(px / TAPE.width) * 100}%`;
const pctY = (px: number) => `${(px / TAPE.height) * 100}%`;

/** A turning hub, cut off by the edge of the window like the one in the photo. */
function Hub({ centre, from, to }: { centre: number; from: number; to: number }) {
  const radius = 95;
  const width = to - from;
  return (
    <span
      className="absolute overflow-hidden"
      style={{ left: pctX(from - TAPE.x), top: pctY(467 - radius - TAPE.y), width: pctX(width), height: pctY(radius * 2) }}
    >
      <svg
        viewBox="-50 -50 100 100"
        className="absolute top-0 h-full max-w-none motion-safe:animate-[spin_5s_linear_infinite]"
        style={{ left: `${((centre - radius - from) / width) * 100}%`, width: `${((radius * 2) / width) * 100}%` }}
      >
        <circle r="49" fill="#e9e7e2" />
        <circle r="39" fill="#cfccc5" />
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x="-2" y="-46" width="4" height="13" rx="1" fill="#8f8c85" transform={`rotate(${i * 30})`} />
        ))}
        <circle r="30" fill="#f7f6f3" />
        <rect x="-3" y="-28" width="6" height="12" rx="2" fill="#c3c0b9" />
      </svg>
    </span>
  );
}

function Side({ className, style }: { className: string; style: React.CSSProperties }) {
  return <span className={`absolute ${className}`} style={style} />;
}

/**
 * A video tape that leans towards the pointer. A new `tapeKey` turns it over to
 * show another tape; a new `label` on the same tape is written straight away.
 */
export function Tape3D({
  label,
  tapeKey,
  stage = "aspect-[1.35] rounded-3xl bg-[radial-gradient(ellipse_at_50%_45%,#f6e3d0,#efe7d9_60%,#ebe4d6)]",
}: {
  label: string;
  tapeKey: string | number;
  stage?: string;
}) {
  const reduced = useReducedMotionSafe();
  const [turned, setTurned] = useState({ tapeKey, label });
  const shown = reduced || turned.tapeKey === tapeKey ? label : turned.label;

  const flip = useMotionValue(0);
  const tiltX = useSpring(8, { stiffness: 120, damping: 18 });
  const tiltY = useSpring(-20, { stiffness: 120, damping: 18 });
  const rotateY = useTransform(() => tiltY.get() + flip.get());

  // Turn the tape edge-on, change its label there, and turn it back.
  useEffect(() => {
    if (reduced || turned.tapeKey === tapeKey) return;
    const controls = animate(flip, 110, {
      duration: 0.18,
      ease: "easeIn",
      onComplete: () => {
        setTurned({ tapeKey, label });
        flip.set(-70);
        animate(flip, 0, { type: "spring", stiffness: 150, damping: 19 });
      },
    });
    return () => controls.stop();
  }, [tapeKey, label, turned, reduced, flip]);

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const box = e.currentTarget.getBoundingClientRect();
    tiltY.set(((e.clientX - box.left) / box.width - 0.5) * 56);
    tiltX.set(-((e.clientY - box.top) / box.height - 0.5) * 36);
  };
  const rest = () => {
    tiltX.set(8);
    tiltY.set(-20);
  };

  const wall = "bg-[#1d1d1c]";

  return (
    <div
      aria-hidden
        onPointerMove={tilt}
        onPointerLeave={rest}
        className={`relative flex items-center justify-center [perspective:1100px] ${stage}`}
      >
        <span className="absolute bottom-[15%] h-7 w-[62%] rounded-[50%] bg-[#5c3a22]/30 blur-xl" />
        <motion.div
          style={{ rotateX: tiltX, rotateY, transformStyle: "preserve-3d" }}
          className="relative aspect-[1.995] w-[80%]"
        >
          <Side className={`inset-0 rounded-[8px] ${wall}`} style={{ transform: `translateZ(${-DEPTH / 2}px)` }} />
          <Side
            className="inset-x-1 bg-gradient-to-b from-[#4a4a47] to-[#2a2a28]"
            style={{ top: -DEPTH / 2, height: DEPTH, transform: "rotateX(90deg)" }}
          />
          <Side className={`inset-x-1 ${wall}`} style={{ bottom: -DEPTH / 2, height: DEPTH, transform: "rotateX(-90deg)" }} />
          <Side className="inset-y-1 bg-[#2b2b29]" style={{ left: -DEPTH / 2, width: DEPTH, transform: "rotateY(-90deg)" }} />
          <Side className="inset-y-1 bg-[#2b2b29]" style={{ right: -DEPTH / 2, width: DEPTH, transform: "rotateY(90deg)" }} />
          <div
            className="absolute inset-0 overflow-hidden rounded-[8px] bg-[#1d1d1c]"
            style={{ transform: `translateZ(${DEPTH / 2}px)` }}
          >
            <Image
              src="/images/vhs-tape-custom.webp"
              alt=""
              width={PHOTO.width}
              height={PHOTO.height}
              sizes="560px"
              priority
              className="absolute max-w-none"
              style={{ left: pctX(-TAPE.x), top: pctY(-TAPE.y), width: pctX(PHOTO.width), height: pctY(PHOTO.height) }}
            />
            <Hub centre={478} from={383} to={490} />
            <Hub centre={1288} from={1282} to={1383} />
            <div
              className="@container absolute flex flex-col justify-center px-[3%] text-slate-dark"
              style={{ left: pctX(562 - TAPE.x), top: pctY(306 - TAPE.y), width: pctX(642), height: pctY(340) }}
            >
              <span
                className="line-clamp-3 text-[clamp(13px,13.5cqw,34px)] leading-[1.05] break-words"
                style={{ fontFamily: "var(--font-caveat), cursive" }}
              >
                {shown}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
  );
}
