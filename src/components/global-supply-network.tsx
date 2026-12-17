import { GlobeAsiaAustraliaIcon } from "@heroicons/react/24/outline";

const plants = [
  {
    name: "India plant — Kharkoda",
    subtitle: "Primary global export hub · All 10 materials",
    regions: [
      ["Domestic & Middle East", "🇮🇳 India · 🇦🇪 UAE & Gulf · 🇸🇦 Saudi Arabia · 🇶🇦 Qatar"],
      ["Europe", "🇩🇪 Germany · 🇬🇧 UK · 🇫🇷 France · 🇳🇱 Netherlands · 🇮🇹 Italy · All EU"],
      ["Americas & Africa", "🇺🇸 USA · 🇨🇦 Canada · 🇧🇷 Brazil · 🇿🇦 South Africa"],
    ],
    leadTime: "Lead time: 10–21 days international · 3–7 days India domestic",
  },
  {
    name: "Vietnam plant — Hanoi",
    subtitle: "Asia-Pacific supply hub · All 10 materials",
    regions: [
      ["East Asia (Primary)", "🇯🇵 Japan · 🇰🇷 South Korea · 🇹🇼 Taiwan · 🇨🇳 China · 🇭🇰 Hong Kong"],
      ["Southeast Asia", "🇸🇬 Singapore · 🇲🇾 Malaysia · 🇹🇭 Thailand · 🇮🇩 Indonesia · 🇵🇭 Philippines"],
      ["Oceania", "🇦🇺 Australia · 🇳🇿 New Zealand"],
    ],
    leadTime: "Lead time: 7–14 days Asia-Pacific · 1–2 days Vietnam domestic",
  },
] as const;

const advantages = [
  ["Supply chain security", "No single point of failure. If one plant faces disruption, the other continues to your specification — critical for OEM and automotive supply continuity."],
  ["Competitive regional pricing", "India pricing for ME, Europe, and Americas; Vietnam pricing for Asia-Pacific. You get the best landed cost regardless of location."],
  ["Faster lead times — global", "APAC customers receive from Hanoi in 7–14 days instead of 21+ from India. Western customers ship from our larger India facility."],
  ["Country-of-origin flexibility", "Choose India or Vietnam origin to suit your import duty structure, trade agreements, or supply-chain documentation requirements."],
  ["Same quality — zero compromise", "Both plants run the same ISO 9001:2015 QMS, specifications, and testing protocols. Switching plants needs no re-qualification."],
  ["Strategic Asia-Pacific access", "Vietnam is Southeast Asia's fastest-growing electronics and semiconductor hub. Our Hanoi plant sits at the centre of that demand."],
] as const;

export function GlobalSupplyNetwork() {
  return (
    <section className="bg-[#f1f5fb] px-5 py-14 text-[#111820] sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]" aria-labelledby="global-supply-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#0f6cad] sm:text-[11px]">
              <span className="h-[3px] w-7 bg-[#0f6cad]" />
              <span>Global supply network</span>
            </div>
            <h2 id="global-supply-title" className="mt-6 max-w-[760px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] lg:text-[2.8rem]">Two plants. Global reach.</h2>
          </div>
          <p className="max-w-[620px] text-[15px] leading-[1.45] tracking-[-.025em] text-[#64717c] sm:text-[17px]">
            Regional supply points bring shorter lead times, country-of-origin flexibility and dual-plant supply continuity.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:mt-11 lg:grid-cols-2 lg:gap-8">
          {plants.map((plant) => (
            <article key={plant.name} className="border border-[#d8e0e7] bg-white p-6 sm:p-7 lg:p-8">
              <GlobeAsiaAustraliaIcon className="h-10 w-10 text-[#0d6bc5]" strokeWidth={2.1} aria-hidden="true" />
              <h3 className="mt-7 text-[20px] font-black uppercase leading-none tracking-[-.045em] sm:text-[21px]">{plant.name}</h3>
              <p className="mt-3 text-[13px] text-[#718090] sm:text-[14px]">{plant.subtitle}</p>
              <div className="mt-7 space-y-6">
                {plant.regions.map(([name, countries]) => (
                  <div key={name}>
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[.12em] text-[#0f6cad]">{name}</p>
                    <p className="mt-3 text-[14px] leading-[1.4] text-[#3f4b57] sm:text-[15px]">{countries}</p>
                  </div>
                ))}
              </div>
              <p className="mt-7 border-t border-[#dfe4e8] pt-5 font-mono text-[10px] font-medium leading-[1.4] text-[#1674b9] sm:text-[11px]">{plant.leadTime}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-11 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-9">
          {advantages.map(([title, description]) => (
            <article key={title}>
              <h3 className="text-[15px] font-black uppercase leading-[1.05] tracking-[-.035em] sm:text-[16px]">{title}</h3>
              <p className="mt-5 text-[13px] leading-[1.5] text-[#64717c] sm:text-[14px]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
