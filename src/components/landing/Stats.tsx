const stats = [
  { value: "12K+", label: "Active Students" },
  { value: "320+", label: "Expert Mentors" },
  { value: "98%", label: "Completion Rate" },
  { value: "25+", label: "Years of Impact" },
];

export const Stats = () => (
  <section className="bg-background py-16">
    <div className="container">
      <div className="rounded-3xl bg-gradient-mint text-primary-foreground p-10 md:p-14 grid grid-cols-2 md:grid-cols-4 gap-8 shadow-mint">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-4xl md:text-5xl font-bold">{s.value}</div>
            <div className="mt-2 text-sm md:text-base font-medium opacity-80">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
