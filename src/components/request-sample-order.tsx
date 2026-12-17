const actions = [
  {
    eyebrow: "Quote in 24 hours",
    title: "Online RFQ form",
    description: "Select material, grade, form, dimensions and certifications. Pricing within 24 hours.",
    label: "Open form",
    href: "mailto:info@fluoroplastsolutions.in?subject=Online RFQ request",
  },
  {
    eyebrow: "Test before you order",
    title: "Material sample",
    description: "Small test sizes of any of our 10 material families, dispatched within 2 days.",
    label: "Request",
    href: "mailto:info@fluoroplastsolutions.in?subject=Material sample request",
  },
  {
    eyebrow: "Fastest response",
    title: "WhatsApp enquiry",
    description: "Send photos, drawings or a description. Usually same-day response.",
    label: "Open WhatsApp",
    href: "https://wa.me/919953289335",
  },
  {
    eyebrow: "Free service",
    title: "Drawing review",
    description: "Upload PDF, DWG, DXF or STEP. We recommend material and grade with a quote.",
    label: "Upload",
    href: "mailto:info@fluoroplastsolutions.in?subject=Drawing review request",
  },
] as const;

export function RequestSampleOrder() {
  return (
    <section id="quote" className="bg-[#050b2b] px-5 py-16 text-white sm:px-10 sm:py-20 lg:px-0" aria-labelledby="request-sample-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#55b9e4] sm:text-[11px]">
          <span className="h-[3px] w-7 bg-[#55b9e4]" />
          <span>Get material &amp; pricing</span>
        </div>
        <h2 id="request-sample-title" className="mt-6 max-w-[760px] text-[33px] font-black uppercase leading-[.9] tracking-normal lg:text-[2.2rem]">Request. Sample. Order.</h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-11 lg:grid-cols-4">
          {actions.map((action) => (
            <article key={action.title} className="flex min-h-[210px] flex-col bg-[#0960bf] p-6 transition-colors hover:bg-[#0879d0] sm:p-7">
              <p className="font-mono text-[9px] font-medium uppercase tracking-[.15em] text-[#8ac9e8]">{action.eyebrow}</p>
              <h3 className="mt-6 text-[18px] font-black uppercase leading-[1.05] tracking-normal sm:text-[19px]">{action.title}</h3>
              <p className="mt-4 text-[14px] leading-[1.4] text-white/70 sm:text-[15px]">{action.description}</p>
              <a href={action.href} target={action.href.startsWith("https://") ? "_blank" : undefined} rel={action.href.startsWith("https://") ? "noreferrer" : undefined} className="mt-auto pt-6 text-[12px] font-medium uppercase tracking-[.08em] text-white transition hover:text-[#a7e9f3]">{action.label} <span className="ml-1">→</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
