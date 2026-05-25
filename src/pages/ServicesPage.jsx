export default function ServicesPage() {
  const services = [
    { title: "Frontend Architecture", desc: "State-driven React applications bundled efficiently with micro-frontend readiness.", icon: "⚛️" },
    { title: "Interactive 3D / WebGL", desc: "Immersive spatial assets built directly inside browser pipelines via Three.js frameworks.", icon: "🌐" },
    { title: "Interface Systems", desc: "Custom scannable UI/UX layout setups featuring beautiful utility-first Tailwind engineering.", icon: "🎨" }
  ];

  return (
    <section className="pt-32 pb-24 bg-cyan-950/20 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold sm:text-4xl">Core Capabilities</h2>
          <p className="text-slate-400 mt-2">Tailored development architectures engineered for high performance.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((srv, i) => (
            <div key={i} className="bg-slate-900/80 p-8 rounded-xl border border-cyan-900/60 hover:border-cyan-400/60 transition group">
              <div className="text-3xl mb-4 bg-cyan-950 w-12 h-12 flex items-center justify-center rounded-lg border border-cyan-800">{srv.icon}</div>
              <h3 className="text-xl font-bold text-cyan-100 group-hover:text-cyan-400 transition">{srv.title}</h3>
              <p className="text-slate-400 mt-3 text-sm leading-relaxed">{srv.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}