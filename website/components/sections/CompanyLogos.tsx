import Section from "@/components/common/Section";

const companies = [
  { name: "Honeywell", mark: "Hw" },
  { name: "SaiAgrotel", mark: "SA" },
  { name: "NESD Labs", mark: "NL" },
  { name: "Precise Technology", mark: "PT" },
  { name: "Transworld", mark: "Tw" },
];

export default function CompanyLogos() {
  return (
    <Section bordered="y" spacing="sm" className="bg-slate-900">
      <p className="mb-8 text-center text-sm uppercase tracking-[0.3em] text-slate-400">
        Trusted Experience
      </p>

      <ul
        aria-label="Companies where Shyam has worked"
        className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14"
      >
        {companies.map((company) => (
          <li key={company.name} className="group text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full border border-slate-700 bg-slate-950 font-semibold tracking-wide text-slate-300 transition-colors group-hover:border-blue-500/60 group-hover:text-white">
              <span aria-hidden="true">{company.mark}</span>
            </div>
            <p className="mt-3 text-sm font-semibold tracking-[0.08em] text-slate-400 transition-colors group-hover:text-white">
              {company.name}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
