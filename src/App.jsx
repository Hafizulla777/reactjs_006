import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

// --- 1. Your 3D Model Component ---
function Model() {
  const modelRef = useRef();

  useFrame((state) => {
    if (modelRef.current) {
      modelRef.current.rotation.y += 0.005; // Standard continuous spin rate
      const time = state.clock.elapsedTime;
      modelRef.current.position.y = Math.sin(time) * 0.12; // Time tracking parameter fix
    }
  });

  return (
    <mesh ref={modelRef}>
      <sphereGeometry args={[1.6, 36, 36]} />
      <meshStandardMaterial 
        color="#22d3ee" 
        wireframe={true} 
        transparent={true}
        opacity={0.6}
      />
    </mesh>
  );
}

// --- 2. Main Verified Application ---
export default function App() {
  const [showSignIn, setShowSignIn] = useState(false);

  const projects = [
    { title: "Quantum Automation Framework", desc: "Automated end-to-end continuous regression testing pipelines with zero system configuration friction.", tag: "QA / Systems" },
    { title: "Neural 3D Engine Architecture", desc: "Web-based responsive virtualization engines rendering multi-threaded instances seamlessly.", tag: "Graphics Engine" },
    { title: "Autonomous Trace Matrix", desc: "A predictive analysis parsing ecosystem ensuring 100% test coverage metrics reports.", tag: "Data Infra" }
  ];

  const reviews = [
    { name: "Sarah Jenkins", role: "VP of Engineering at CloudScale", quote: "Their technical pipeline is immaculate. The implementation of automated testing matrices saved us hundreds of engineering hours before shipping core branches." },
    { name: "Marcus Chen", role: "Technical Director at Nexus Labs", quote: "Absolute perfectionists. The combination of clean, optimized interactive UI layouts with resilient architectural workflows sets a completely new benchmark." }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-cyan-500/30 overflow-x-hidden">
      
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-16 border-b border-slate-900/80 sticky top-0 bg-slate-950/80 backdrop-blur-xl z-50">
        <div className="text-xl font-black tracking-widest text-slate-50">
          PRO<span className="text-cyan-400">TECH</span>
        </div>
        <div className="hidden md:flex items-center gap-10">
          <a href="#home" className="text-xs font-bold tracking-widest text-slate-400 hover:text-cyan-400 transition-colors duration-200">HOME</a>
          <a href="#projects" className="text-xs font-bold tracking-widest text-slate-400 hover:text-cyan-400 transition-colors duration-200">PROJECTS</a>
          <a href="#reviews" className="text-xs font-bold tracking-widest text-slate-400 hover:text-cyan-400 transition-colors duration-200">REVIEWS</a>
        </div>
        <button 
          onClick={() => setShowSignIn(true)}
          className="border border-cyan-400/30 hover:border-cyan-400 bg-cyan-950/20 text-cyan-400 font-bold px-5 py-2 text-xs uppercase tracking-widest rounded transition-all duration-300"
        >
          Sign In
        </button>
      </nav>

      {/* HERO SECTION - FIXED GRID LAYOUT WITH VISIBLE 3D CANVAS */}
      <header id="home" className="relative grid grid-cols-1 lg:grid-cols-12 items-center px-6 py-12 md:px-16 min-h-[calc(100vh-80px)] gap-12 max-w-7xl mx-auto border-b border-slate-900/60">
        
        {/* Deep Glow Elements */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />

        {/* Left Side text layout block */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left z-10">
          <div className="inline-block px-3 py-1 border border-cyan-500/20 bg-cyan-500/5 rounded-full text-[10px] font-bold tracking-widest text-cyan-400 uppercase">
            Architectural Precision & Design
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] uppercase text-white">
            WE ARCHITECT THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500">
              UNCOMPROMISING FUTURE
            </span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
            Deploying bleeding-edge 3D virtualization and fault-tolerant continuous architecture frameworks. We remove engineering blindspots to build high-impact tech infrastructure.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <a href="#projects" className="bg-cyan-400 hover:bg-cyan-500 text-slate-950 font-bold px-7 py-3 text-xs uppercase tracking-widest rounded shadow-lg shadow-cyan-500/10 transition-all duration-200">
              Review Case Studies
            </a>
          </div>
        </div>

        {/* Right Side: Explicitly Locked 3D Object Render Wrapper */}
        <div className="lg:col-span-5 w-full h-[380px] md:h-[500px] relative flex items-center justify-center rounded-2xl bg-gradient-to-b from-slate-900/40 to-transparent border border-slate-900/40 p-4">
          <div className="absolute inset-0 bg-cyan-500/[0.02] rounded-2xl blur-xl pointer-events-none" />
          
          {/* Canvas Height/Width strictly initialized via styles and parent layout blocks to prevent component collapsing */}
          <div className="w-full h-full relative z-20">
            <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}>
              <ambientLight intensity={0.7} />
              <directionalLight position={[3, 5, 2]} intensity={2.5} color="#22d3ee" />
              <pointLight position={[-3, -5, -2]} intensity={1.5} color="#0891b2" />
              
              <Suspense fallback={null}>
                <Model />
              </Suspense>
              
              <OrbitControls enableZoom={false} enablePan={false} />
            </Canvas>
          </div>
        </div>
      </header>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="mb-16 text-center md:text-left">
          <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase block mb-2">// CAPABILITIES MATRIX</span>
          <h2 className="text-3xl font-extrabold tracking-tight text-white uppercase">Featured Engineering Projects</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((proj, i) => (
            <div key={i} className="group relative border border-slate-900 bg-slate-950/40 p-8 rounded-xl hover:border-slate-800 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-cyan-500 to-transparent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 bg-slate-900 px-2.5 py-1 rounded-md">{proj.tag}</span>
                <h3 className="text-lg font-bold text-slate-100 mt-6 mb-3 group-hover:text-cyan-400 transition-colors duration-200">{proj.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{proj.desc}</p>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-900/60 flex items-center gap-2 text-xs font-bold tracking-wider text-cyan-400 group-hover:gap-4 transition-all duration-200 cursor-pointer">
                ANALYZE BLUEPRINT <span>&rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section id="reviews" className="py-24 bg-slate-950/40 border-t border-b border-slate-900 px-6 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div>
            <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase block mb-2">// CLIENT VALIDATION</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-white uppercase mb-4">Trusted by Market Leaders</h2>
            <p className="text-slate-400 text-xs leading-relaxed">
              Read transparent system feedback from technical managers who prioritize bug-free architectural deployments under absolute zero-fault production benchmarks.
            </p>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.map((rev, i) => (
              <div key={i} className="bg-slate-900/20 border border-slate-900/60 p-8 rounded-xl flex flex-col justify-between">
                <p className="text-slate-300 italic text-xs leading-relaxed mb-6">"{rev.quote}"</p>
                <div>
                  <h4 className="text-xs font-bold text-white tracking-widest uppercase">{rev.name}</h4>
                  <p className="text-[10px] font-bold text-cyan-400/80 uppercase tracking-wider mt-1">{rev.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POWERFUL ENTERPRISE FOOTER */}
      <footer className="bg-slate-950 text-slate-400 pt-24 pb-12 border-t border-slate-900 px-6 md:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-slate-900">
          
          <div className="md:col-span-5 space-y-6">
            <div className="text-2xl font-black tracking-widest text-white">PRO<span className="text-cyan-400">TECH</span></div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              An elite technical engineering firm producing secure code architecture, automated quality reassurance matrices, and immersive interactive system configurations. 
            </p>
            <div className="flex gap-8 pt-2">
              <div>
                <div className="text-2xl font-black text-cyan-400">99.99%</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mt-1">SLA Accuracy Assurance</div>
              </div>
              <div>
                <div className="text-2xl font-black text-cyan-400">Zero</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mt-1">Critical Regressions</div>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-white tracking-widest uppercase">// CAPABILITIES</h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">3D Systems Engineering</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Automation Matrix Testing</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">UI/UX Pipeline Design</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Cloud Architecture</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-white tracking-widest uppercase">// ARCHITECTURE</h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Open Source Repos</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Security Baselines</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Performance Audits</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">SLA Framework</a></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white tracking-widest uppercase">// PROTOCOL TRANSMISSION</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Subscribe to receive verified engineering architectures and automated performance testing logs.
            </p>
            <div className="flex rounded-md overflow-hidden bg-slate-900/60 border border-slate-800 p-1">
              <input type="email" placeholder="secure_email@domain" className="w-full bg-transparent px-3 text-xs outline-none text-slate-200 placeholder-slate-700" />
              <button className="bg-cyan-500 text-slate-950 font-bold text-[10px] uppercase tracking-wider px-4 py-2 rounded-sm hover:bg-cyan-400 transition-colors">Join</button>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600 font-medium">
          <p>&copy; {new Date().getFullYear()} PROTECH Agency. Engineered with absolute production excellence.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400">Security Policies</a>
            <a href="#" className="hover:text-slate-400">Terms of SLA</a>
          </div>
        </div>
      </footer>

      {/* MODAL SIGN-IN COMPONENT */}
      {showSignIn && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm transition-all duration-300">
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-2xl shadow-cyan-500/5">
            <button 
              onClick={() => setShowSignIn(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors text-lg"
            >
              &times;
            </button>
            <div className="mb-6 text-center">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">Access Secure Portal</h3>
              <p className="text-xs text-slate-500 mt-1">Authenticate identity parameters to view private configurations.</p>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">User Identifier Address</label>
                <input type="email" required placeholder="name@company.com" className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-lg p-3 text-sm text-slate-200 outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">Passphrase Key</label>
                <input type="password" required placeholder="••••••••••••" className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500 rounded-lg p-3 text-sm text-slate-200 outline-none transition-colors" />
              </div>
              <button type="submit" className="w-full bg-cyan-400 hover:bg-cyan-500 text-slate-950 font-bold uppercase tracking-widest text-xs py-3.5 rounded-lg transition-all duration-200 mt-2">
                Authorize Session
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}