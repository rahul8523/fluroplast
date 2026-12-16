const clients = [
  "ptfe-mart",
  "ptfeon",
  "fluon-pfa",
  "ptfeon",
  "fluon-pfa",
  "ptfe-mart",
  "fluon-pfa",
  "ptfe-mart",
  "ptfeon",
] as const;

function ClientMark({ type }: { type: (typeof clients)[number] }) {
  const source = `/images/clients/${type}.svg`;
  return (
    <Image
      src={source}
      alt={type.replaceAll("-", " ")}
      width={190}
      height={60}
      className="h-auto w-[100%] max-w-[190px]"
    />
  );
}

export function ClientsTrustSection() {
  return (
    <section
      id="clients"
      className="bg-white px-5 py-10 text-[#111820] sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]"
    >
      <div className="mx-auto max-w-[1235px]">
        <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.18em] text-[#0f5e9d]">
          <span>08</span>
          <span className="h-px w-10 bg-[#0f5e9d]" />
          <span className="text-[#8a8f93]">Clients &amp; trust</span>
        </div>
        <div className="mt-8 grid gap-8 lg:mt-9 lg:grid-cols-[1.35fr_.9fr] lg:items-start lg:gap-20">
          <h2 className="max-w-[650px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] sm:text-[clamp(2.7rem,5vw,4.5rem)]">
            Specified by
            <br />
            process engineers
          </h2>
        </div>

        <div className="mt-12 grid overflow-hidden border border-[#dce1e3] sm:mt-14 lg:mt-12 lg:grid-cols-[1.25fr_.85fr]">
          <div className="grid grid-cols-2 sm:grid-cols-3">
            {clients.map((client, index) => (
              <div
                key={`${client}-${index}`}
                className="flex min-h-[112px] items-center justify-center border-b border-r border-[#dce1e3] px-4 py-5 sm:min-h-[130px]"
              >
                <ClientMark type={client} />
              </div>
            ))}
          </div>
          <aside className="flex min-h-[340px] flex-col justify-between bg-[#075a9c] p-8 text-white sm:p-10 lg:min-h-0">
            <div>
              <span className="block text-[54px] font-black leading-[.45] text-[#51bdc8]">
                “
              </span>
              <p className="mt-5 max-w-[360px] text-[17px] font-medium leading-[1.25]">
                Their lined spools have been in continuous chlor-alkali service
                for six years without a single failure. The inspection
                documentation alone puts them ahead of every alternative we
                evaluated.
              </p>
            </div>
            <div>
              <p className="text-[15px] font-medium uppercase">
                Head of Maintenance
              </p>
              <p className="mt-1 font-mono text-[12px] text-white/75">
                Speciality chemicals manufacturer, Gujarat
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
import Image from "next/image";
