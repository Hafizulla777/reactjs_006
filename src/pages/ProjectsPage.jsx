export default function ProjectsPage() {
  const projects = [
    { title: "Aether Dashboard System", tag: "React / Tailwind", color: "from-cyan-900 to-slate-950" },
    { title: "Verdant E-Commerce Pipeline", tag: "Next.js / WebGL", color: "from-teal-950 to-slate-950" },
    { title: "Quantum Analytics Console", tag: "TypeScript / Three.js", color: "from-blue-950 to-slate-950" },
    { title: "Strata Core Cloud Platform", tag: "React / Tailwind CSS", color: "from-slate-900 to-cyan-950" }
  ];

  return (
    <section className="pt-32 pb-24 max-w-7xl mx-auto px-6 min-h-screen">
      <div className="mb-12">
        <h2 className="text-3xl font-bold sm:text-4xl">Selected Operations</h2>
        <p className="text-slate-400 mt-2">Recent client system launches and production environments.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((proj, i) => (
          <div key={i} className={`bg-linear-to-br ${proj.color} rounded-2xl border border-cyan-900/60 overflow-hidden group hover:shadow-xl hover:shadow-cyan-500/5 transition`}>
            <div className="h-48 bg-cyan-950/50 flex items-center justify-center border-b border-cyan-900/40 relative">
              <span className="text-cyan-500/10 font-black text-7xl select-none">CODEBASE</span>
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold tracking-wider text-cyan-400 uppercase">{proj.tag}</span>
              <h3 className="text-xl font-bold mt-1 text-slate-100 group-hover:text-cyan-300 transition">{proj.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}