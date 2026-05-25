export default function AboutPage() {
  return (
    <section className="pt-32 pb-24 max-w-7xl mx-auto px-6 min-h-screen flex items-center">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        <div className="bg-linear-to-br from-cyan-900/40 to-slate-900 p-8 rounded-2xl border border-cyan-800/40 relative">
          <div className="text-6xl font-black text-cyan-800/20 absolute top-4 right-6">01</div>
          <h4 className="text-xl font-bold text-cyan-400 mb-2">Our Mission</h4>
          <p className="text-slate-300 leading-relaxed">
            We are a team of front-end engineering perfectionists dedicated to erasing the line between data presentation and immersive storytelling. No templates, no bloat—just clean, performant, modular web assets built to scale.
          </p>
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-cyan-100 sm:text-4xl">Engineering Exceptional User Experiences</h2>
          <p className="text-slate-400">
            Whether optimizing render behaviors or rigging procedural WebGL structures, our focus remains on providing robust technical infrastructure alongside stunning UI components.
          </p>
          <div className="grid grid-cols-2 gap-4 text-center pt-2">
            <div className="bg-cyan-950/40 p-4 rounded-xl border border-cyan-900">
              <div className="text-2xl font-bold text-cyan-400">100%</div>
              <div className="text-xs text-slate-400">Client Satisfaction</div>
            </div>
            <div className="bg-cyan-950/40 p-4 rounded-xl border border-cyan-900">
              <div className="text-2xl font-bold text-cyan-400">&lt; 1.2s</div>
              <div className="text-xs text-slate-400">Avg Load Speeds</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}