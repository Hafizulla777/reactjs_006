export default function TestimonialsPage() {
  const testimonials = [
    { quote: "The 3D canvas integration transformed our presentation stack completely. Fluid frame rates and exceptionally clean component breakdowns.", author: "Marcus Vance", role: "CTO, Horizon Labs" },
    { quote: "Their command of state handoffs and utility styles helped us transition layouts in half our anticipated timeline.", author: "Elena Rostova", role: "Product VP, CoreStream" }
  ];

  return (
    <section className="pt-32 pb-24 max-w-7xl mx-auto px-6 min-h-screen flex items-center">
      <div className="w-full">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold sm:text-4xl">Field Validation</h2>
          <p className="text-slate-400 mt-2">What engineering directors say about our delivery schedules.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((tst, i) => (
            <div key={i} className="bg-linear-to-tr from-cyan-950/30 to-slate-900 p-8 rounded-xl border border-cyan-900/40 relative">
              <span className="text-5xl text-cyan-500/20 absolute top-4 left-4 font-serif">“</span>
              <p className="text-slate-300 italic relative z-10 pl-4">{tst.quote}</p>
              <div className="mt-6 border-t border-cyan-900/60 pt-4 pl-4">
                <div className="font-bold text-cyan-400 text-sm">{tst.author}</div>
                <div className="text-xs text-slate-400">{tst.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}