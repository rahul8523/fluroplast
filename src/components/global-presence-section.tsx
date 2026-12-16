const countries = [
  ["Ahmedabad", "HQ & Plant I"],
  ["Binh Duong", "Plant II"],
  ["USA", "North America"],
  ["Canada", "North America"],
  ["UAE (Dubai)", "Middle East"],
  ["Saudi Arabia", "Middle East"],
  ["Jordan", "Middle East"],
  ["Qatar", "Middle East"],
  ["Oman", "Middle East"],
  ["Germany", "Europe"],
  ["Italy", "Europe"],
  ["China", "Asia"],
  ["South Korea", "Asia"],
  ["Japan", "Asia"],
  ["Thailand", "Asia"],
  ["Malaysia", "Asia"],
  ["Singapore", "Asia"],
  ["Indonesia", "Asia"],
] as const;

function PresenceMap() {
  return (
    <svg
      viewBox="0 0 820 430"
      className="h-auto w-full"
      role="img"
      aria-label="Global shipping routes from India and Vietnam"
    >
      <defs>
        <pattern
          id="map-dots"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.3" fill="#cfd4d7" />
        </pattern>
      </defs>
      <path
        fill="url(#map-dots)"
        d="M55 108 88 75l51 4 28 25 42-8 30 28-24 34-43 4-18 33-36-7-22-32-39-10zm150 89 28 13 17 44-18 67-25 38-19-54 12-47-17-37zm164-123 34-21 42 9 18 22-19 16-42-3-21 16-30-12zm-9 53 44-14 28 22-8 42-20 31-8 52-25 55-23-38 9-53-18-39zm96-55 52-14 69 10 45 25 82 10 45 34-18 34-58-4-39-24-46 10-38-18-51 12-35-29zm173 82 45-8 33 19-14 25-43 1-25-17zm-24 75 37 8 28 28-36 16-35-17z"
      />
      <g
        fill="none"
        stroke="#26b8dc"
        strokeWidth="1.5"
        strokeDasharray="3 5"
        opacity=".9"
      >
        <path d="M520 246Q342 142 120 128" />
        <path d="M520 246Q355 196 142 196" />
        <path d="M520 246Q418 139 366 128" />
        <path d="M520 246Q474 154 442 154" />
        <path d="M520 246Q586 150 628 154" />
        <path d="M520 246Q648 150 706 170" />
        <path d="M520 246Q706 195 758 192" />
        <path d="M520 246Q666 266 706 295" />
        <path d="M520 246Q632 306 668 325" />
        <path d="M520 246Q588 332 620 350" />
      </g>
      <g fill="#0db4d5" stroke="white" strokeWidth="2">
        <circle cx="520" cy="246" r="9" />
        <circle cx="548" cy="274" r="9" />
        <circle cx="120" cy="128" r="6" />
        <circle cx="142" cy="196" r="6" />
        <circle cx="366" cy="128" r="6" />
        <circle cx="442" cy="154" r="6" />
        <circle cx="628" cy="154" r="6" />
        <circle cx="706" cy="170" r="6" />
        <circle cx="758" cy="192" r="6" />
        <circle cx="706" cy="295" r="6" />
        <circle cx="668" cy="325" r="6" />
        <circle cx="620" cy="350" r="6" />
      </g>
      <g fill="#1e252a" fontSize="12" fontFamily="Neulis Sans, sans-serif">
        <text x="536" y="247">
          India
        </text>
        <text x="563" y="278">
          Vietnam
        </text>
        <text x="130" y="126">
          Canada
        </text>
        <text x="152" y="194">
          USA
        </text>
        <text x="376" y="126">
          Germany
        </text>
        <text x="452" y="152">
          Italy
        </text>
        <text x="638" y="152">
          China
        </text>
        <text x="716" y="168">
          South Korea
        </text>
        <text x="768" y="190">
          Japan
        </text>
        <text x="716" y="293">
          Malaysia
        </text>
        <text x="678" y="323">
          Singapore
        </text>
        <text x="630" y="348">
          Indonesia
        </text>
      </g>
    </svg>
  );
}

export function GlobalPresenceSection() {
  return (
    <section
      id="global"
      className="bg-white px-5 py-10 text-[#111820] sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]"
    >
      <div className="mx-auto max-w-[1235px]">
        <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.18em] text-[#0f5e9d]">
          <span>07</span>
          <span className="h-px w-10 bg-[#0f5e9d]" />
          <span className="text-[#8a8f93]">Global presence</span>
        </div>
        <div className="mt-8 grid gap-8 lg:mt-9 lg:grid-cols-[minmax(0,1fr)_245px] lg:items-start lg:gap-8">
          <div className="min-w-0">
            <h2 className="max-w-[700px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] sm:text-[clamp(2.7rem,5vw,4.5rem)]">
              Shipped from two
              <br />
              plants, everywhere
            </h2>
            <div className="mt-7 sm:mt-9">
              <Image
                src="/images/global-presence/world-routes.png"
                alt="Global shipping routes from India and Vietnam"
                width={1774}
                height={900}
                sizes="(max-width: 1023px) 100vw, 950px"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
          <aside className="border-t border-[#58c2d8] pt-4 lg:border-t-0 lg:pt-2">
            <div className="grid grid-cols-2 gap-x-3 gap-y-2 font-mono text-[9px] uppercase leading-tight text-[#30383d] sm:grid-cols-3 sm:text-[10px] lg:grid-cols-1">
              {countries.map(([country, region]) => (
                <div
                  key={country}
                  className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-1"
                >
                  <span className="min-w-0">{country}</span>
                  <span className="min-w-0 text-[#687076]">{region}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-2 border-t border-[#55bfd4] pt-3 text-[#0564a7]">
              {[
                ["24", "Countries served"],
                ["07", "Support hubs"],
                ["310+", "Active clients"],
                ["98.4%", "On-time dispatch"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="border-b border-[#55bfd4] py-3 first:border-r first:pr-4 odd:pr-4 even:pl-4"
                >
                  <strong className="block text-[29px] font-medium leading-none tracking-[-.06em]">
                    {value}
                  </strong>
                  <span className="mt-1 block max-w-[70px] text-[10px] leading-tight text-[#343b40]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
import Image from "next/image";
