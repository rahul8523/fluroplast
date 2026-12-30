"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./experience-section.module.css";
import {
  fallbackExperienceSection,
  fetchExperienceSection,
  type ExperienceSectionData,
} from "@/lib/experience-section";

function YearsCounter({ value, suffix }: { value: string; suffix: string }) {
  const counter = useRef<SVGSVGElement>(null);
  const totalYears = Math.max(Number.parseInt(value, 10) || 0, 0);
  const [years, setYears] = useState(totalYears);

  useEffect(() => {
    const element = counter.current;
    setYears(totalYears);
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

      setYears(0);
      frame = requestAnimationFrame(count);
    });

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [totalYears]);

  return (
    <svg
      ref={counter}
      viewBox="0 0 400 200"
      aria-hidden="true"
      className={styles.counter}
    >
      <g transform="translate(12 10)">
        {years === totalYears && totalYears === 35 ? (
          <g>
            <path d="M4 51C4 22 29 0 61 0S119 21 119 50C119 66 110 80 95 86C112 94 122 109 122 127C122 157 96 180 61 180S1 157 0 126H31C32 141 45 151 61 151C78 151 91 141 91 126C91 111 78 100 61 100H38V75H61C76 75 88 65 88 52C88 39 77 29 61 29C47 29 35 38 35 51Z" />
            <path d="M149 3H246V31H173L170 75C177 70 187 66 199 66C232 66 259 90 259 122C259 155 231 180 196 180C163 180 137 158 134 129H165C168 142 180 151 196 151C214 151 228 139 228 122C228 106 214 94 196 94C185 94 175 99 169 106H140Z" />
          </g>
        ) : (
          <text x={years < 10 ? "118" : "-9 118"} y="176">
            {years}
          </text>
        )}
        {suffix === "+" ? (
          <path d="M311 50H337V89H375V115H337V155H311V115H271V89H311Z" />
        ) : (
          <text x="280" y="150" fontSize="130" fontWeight="700">{suffix}</text>
        )}
      </g>
    </svg>
  );
}

export function ExperienceSection() {
  const [section, setSection] = useState<ExperienceSectionData | null>(fallbackExperienceSection);

  useEffect(() => {
    let active = true;
    fetchExperienceSection()
      .then((data) => {
        if (active) setSection(data);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  if (!section?.is_active) return null;

  return (
    <section
      id="experience"
      className={`${styles.section} px-5 text-white`}
      style={{ backgroundImage: `url("${section.background_image}")` }}
    >
      <div className={`${styles.content} mx-auto max-w-[930px]`}>
        <div className={styles.intro}>
          <h2 className="uppercase">
            {section.headline_line_one}
            <br />
            {section.headline_line_two}
          </h2>
          <p>
            {section.company_line_one}
            <br />
            {section.company_line_two}
            <br />
            {section.company_line_three}
          </p>
        </div>

        <div className={`${styles.milestone} grid items-center`}>
          <p>
            {section.milestone_line_one}
            <br />
            {section.milestone_line_two}
            <br />
            {section.milestone_line_three}
            <br />
            <span className={styles.closingLine}>{section.milestone_line_four}</span>{" "}
            <span className="sr-only">{section.years_value}{section.years_suffix} {section.years_word}</span>
          </p>
          <YearsCounter value={section.years_value} suffix={section.years_suffix} />
          <svg
            viewBox="0 0 650 200"
            aria-label={section.years_word}
            role="img"
            className={styles.years}
          >
            {section.years_word.trim().toLowerCase() === "years" ? (
              <g transform="translate(7 10)">
                <path d="M0 3H32L70 98L108 3H139L63 179H33L54 131Z" />
                <path fillRule="evenodd" d="M274 79H168C172 97 186 109 207 109C222 109 233 103 240 92H272C263 118 238 135 207 135C168 135 138 106 138 67C138 29 168 0 207 0C246 0 275 29 275 68C275 72 275 76 274 79ZM168 55H244C240 37 226 25 207 25C187 25 173 37 168 55Z" />
                <path fillRule="evenodd" d="M397 3H424V132H397V113C387 127 370 135 351 135C315 135 287 106 287 67C287 29 315 0 351 0C370 0 387 8 397 21ZM396 67C396 44 379 27 356 27C333 27 316 44 316 67C316 91 333 108 356 108C379 108 396 91 396 67Z" />
                <path d="M452 3H480V25C489 10 505 1 524 1H528V30H524C496 30 480 45 480 70V132H452Z" />
                <path d="M534 39C534 16 555 0 582 0C611 0 632 17 632 40H603C603 31 594 25 582 25C571 25 563 30 563 38C563 60 635 46 635 93C635 117 614 135 583 135C553 135 532 117 532 93H562C562 103 571 110 583 110C596 110 605 104 605 96C605 74 534 87 534 39Z" />
              </g>
            ) : (
              <text x="0" y="150" fontSize="170" fontWeight="700" fontFamily="Arial, sans-serif">{section.years_word}</text>
            )}
          </svg>
        </div>
      </div>
    </section>
  );
}
