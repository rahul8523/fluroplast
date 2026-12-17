import { ShieldCheckIcon } from "@heroicons/react/24/outline";

const certifications = [
  ["ISO 9001:2015", "Full QMS certification. Every batch documented, traceable, and auditable from raw material to dispatch across both plants."],
  ["FDA 21 CFR 177.1550", "FDA-grade PTFE, TFM, and PFA produced in controlled areas. Declaration of compliance with every order."],
  ["USP Class VI", "PVDF and select PTFE grades certified to USP Class VI for pharmaceutical contact applications."],
  ["ISO 10993", "PEEK rod and sheet available with ISO 10993 biocompatibility certification for medical applications."],
  ["RoHS & REACH", "All standard grades compliant with RoHS Directive and REACH regulation. Documentation for EU procurement."],
  ["Material test reports", "Batch-level traceability covering density, mechanical, dimensional, and applicable certifications."],
] as const;

export function CertificationsCompliance() {
  return (
    <section className="bg-[#f1f5fb] px-5 py-14 text-[#111820] sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]" aria-labelledby="certifications-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#0f6cad] sm:text-[11px]">
              <span className="h-[3px] w-7 bg-[#0f6cad]" />
              <span>Quality &amp; compliance</span>
            </div>
            <h2 id="certifications-title" className="mt-6 max-w-[700px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] lg:text-[2.8rem]">
              Certified. Documented.
              <br />
              Traceable.
            </h2>
          </div>
          <p className="max-w-[620px] text-[15px] leading-[1.45] tracking-[-.025em] text-[#64717c] sm:text-[17px]">
            Certification and grade-specific compliance documentation support procurement across food, pharmaceutical, medical and industrial applications.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-11 lg:grid-cols-3 lg:gap-6">
          {certifications.map(([title, description]) => (
            <article key={title} className="min-h-[202px] border border-[#d8e0e7] bg-white p-6 sm:p-7">
              <ShieldCheckIcon className="h-9 w-9 text-[#0d6bc5]" strokeWidth={2.1} aria-hidden="true" />
              <h3 className="mt-6 text-[18px] font-black uppercase leading-none tracking-[-.04em] sm:text-[19px]">{title}</h3>
              <p className="mt-5 text-[14px] leading-[1.45] text-[#64717c] sm:text-[15px]">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
