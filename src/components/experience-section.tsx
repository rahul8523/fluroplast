"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./experience-section.module.css";

const totalYears = 35;

function YearsCounter() {
  const counter = useRef<SVGSVGElement>(null);
  const [years, setYears] = useState(totalYears);

  useEffect(() => {
    const element = counter.current;
    if (
      !element ||
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    let frame: number;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      observer.disconnect();
      const start = performance.now();
      function count(time: number) {
        const progress = Math.min(Math.max(time - start, 0) / 1300, 1);
        setYears(Math.round(totalYears * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(count);
      }

      frame = requestAnimationFrame(count);
    });

    setYears(0);
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={counter}
      viewBox="0 0 400 200"
      aria-hidden="true"
      className={styles.counter}
    >
      {/* Use the reference lettering once the live count settles. */}
      <g transform="translate(12 10)">
        {years === 35 ? (
          <g>
            <path d="M4 51C4 22 29 0 61 0S119 21 119 50C119 66 110 80 95 86C112 94 122 109 122 127C122 157 96 180 61 180S1 157 0 126H31C32 141 45 151 61 151C78 151 91 141 91 126C91 111 78 100 61 100H38V75H61C76 75 88 65 88 52C88 39 77 29 61 29C47 29 35 38 35 51Z" />
            <path d="M149 3H246V31H173L170 75C177 70 187 66 199 66C232 66 259 90 259 122C259 155 231 180 196 180C163 180 137 158 134 129H165C168 142 180 151 196 151C214 151 228 139 228 122C228 106 214 94 196 94C185 94 175 99 169 106H140Z" />
          </g>
        ) : (
          <text x={years < 10 ? "118" : "-9 118"} y="176">
            {years}
          </text>
        )}
        <path d="M311 50H337V89H375V115H337V155H311V115H271V89H311Z" />
      </g>
    </svg>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className={`${styles.section} px-5 text-white`}>
      <div className={`${styles.content} mx-auto max-w-[930px]`}>
        <div className={styles.intro}>
          <h2 className="uppercase">
            Precision in every form
            <br />
            Performance in every application
          </h2>
          <p>
            Fluoroplast Solutions Pvt. Ltd.
            <br />
            A Global Leader in High-Performance Fluoropolymer Solutions,
            <br />
            Advanced Materials &amp; Engineered Plastics
          </p>
        </div>

        <div className={`${styles.milestone} grid items-center`}>
          <p>
            Empowering
            <br />
            global industries with
            <br />
            high-performance materials
            <br />
            <span className={styles.closingLine}>for over</span>{" "}
            <span className="sr-only">{totalYears}+ years</span>
          </p>
          <YearsCounter />
          <svg
            viewBox="0 0 650 200"
            aria-hidden="true"
            className={styles.years}
          >
            <g transform="translate(7 10)">
              <path d="M0 3H32L70 98L108 3H139L63 179H33L54 131Z" />
              <path
                fillRule="evenodd"
                d="M274 79H168C172 97 186 109 207 109C222 109 233 103 240 92H272C263 118 238 135 207 135C168 135 138 106 138 67C138 29 168 0 207 0C246 0 275 29 275 68C275 72 275 76 274 79ZM168 55H244C240 37 226 25 207 25C187 25 173 37 168 55Z"
              />
              <path
                fillRule="evenodd"
                d="M397 3H424V132H397V113C387 127 370 135 351 135C315 135 287 106 287 67C287 29 315 0 351 0C370 0 387 8 397 21ZM396 67C396 44 379 27 356 27C333 27 316 44 316 67C316 91 333 108 356 108C379 108 396 91 396 67Z"
              />
              <path d="M452 3H480V25C489 10 505 1 524 1H528V30H524C496 30 480 45 480 70V132H452Z" />
              <path d="M534 39C534 16 555 0 582 0C611 0 632 17 632 40H603C603 31 594 25 582 25C571 25 563 30 563 38C563 60 635 46 635 93C635 117 614 135 583 135C553 135 532 117 532 93H562C562 103 571 110 583 110C596 110 605 104 605 96C605 74 534 87 534 39Z" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
