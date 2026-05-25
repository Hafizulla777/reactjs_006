import ModelCanvas from "../ModelCanvas.jsx";

export default function HeroPage({ scrollToSection }) {
  return (
    <header className="pt-32 min-h-screen flex items-center bg-linear-to-b from-cyan-950 via-cyan-900 to-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        <div className="space-y-6 text-center lg:text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 bg-cyan-950/60 px-4 py-2 rounded-full border border-cyan-800/60">
            Next-Gen Web Architecture
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
            Scaling Digital Frontiers <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-teal-300 to-emerald-400">
              Globally Connected
            </span>
          </h1>
          <p className="text-cyan-100/70 text-lg max-w-xl mx-auto lg:mx-0">
            We design, build, and optimize bleeding-edge web applications backed by immersive 3D architectures and lightning-fast user interfaces.
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
            <button onClick={() => scrollToSection("projects")} className="bg-linear-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold px-8 py-4 rounded-lg shadow-lg shadow-cyan-500/20 hover:opacity-90 transition">
              View Our Work
            </button>
            <button onClick={() => scrollToSection("contact")} className="border border-cyan-700 hover:border-cyan-400 px-8 py-4 rounded-lg font-medium transition">
              Contact Us
            </button>
          </div>
        </div>

        <div className="relative flex justify-center items-center">
          <div className="absolute w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl -z-10" />
          <ModelCanvas />
        </div>

      </div>
    </header>
  );
}