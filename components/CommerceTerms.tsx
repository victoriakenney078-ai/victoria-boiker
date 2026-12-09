const terms = [
  {
    title: "Prices in EUR",
    body: "Every work is priced in euro.",
  },
  {
    title: "Worldwide insured shipping",
    body: "The gallery quotes shipping after the destination country.",
  },
  {
    title: "Reserve with a bank transfer",
    body: "A deposit invoice holds the work. The gallery confirms the transfer.",
  },
];

export function CommerceTerms({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const label = tone === "light" ? "text-mahogany" : "text-brass";
  const body = tone === "light" ? "text-navy/75" : "text-ink";
  return (
    <ul className="grid gap-6 sm:grid-cols-3">
      {terms.map((term) => (
        <li key={term.title}>
          <p className={`font-sans text-[11px] uppercase tracking-[0.22em] ${label}`}>{term.title}</p>
          <p className={`mt-2 font-sans text-sm font-light leading-6 ${body}`}>{term.body}</p>
        </li>
      ))}
    </ul>
  );
}
