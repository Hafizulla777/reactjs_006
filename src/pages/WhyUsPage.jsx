export default function WhyUsPage() {
  return (
    <section className="pt-32 pb-24 bg-linear-to-b from-slate-950 to-cyan-950/40 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">Why Technical Leaders Partner With Us</h2>
          <p className="text-slate-400 mt-4 leading-relaxed">
            We eliminate technical debt from day one. By enforcing clean code separation, robust prop validation, and highly scannable configurations, your deployment updates remain frictionless.
          </p>
          <ul className="mt-6 space-y-3 text-slate-300">
            <li className="flex items-center gap-3"><span className="text-cyan-400">✔</span> Component structural modularity</li>
            <li className="flex items-center gap-3"><span className="text-cyan-400">✔</span> Pixel-perfect screen-size scalability</li>
            <li className="flex items-center gap-3"><span className="text-cyan-400">✔</span> Native SEO indexing & asset pre-loading</li>
          </ul>
        </div>
        <div className="bg-cyan-900/20 border border-cyan-800/40 rounded-2xl p-8 space-y-6">
          <h4 className="font-bold text-cyan-300">Our Workflow Core</h4>
          <div className="border-l-2 border-cyan-500 pl-4">
            <h5 className="font-semibold text-sm">01 / Structural Architecture</h5>
            <p className="text-xs text-slate-400 mt-1">Mapping dynamic states and layout blocks precisely.</p>
          </div>
          <div className="border-l-2 border-cyan-700 pl-4">
            <h5 className="font-semibold text-sm text-slate-400">02 / Interactive Synthesis</h5>
            <p className="text-xs text-slate-400 mt-1">Injecting R3F engines, animations, and system hooks.</p>
          </div>
        </div>
      </div>
    </section>
  );
}