export default function ContactPage() {
  return (
    <section className="pt-32 pb-24 bg-cyan-950/10 min-h-screen flex items-center">
      <div className="max-w-4xl mx-auto px-6 text-center w-full">
        <h2 className="text-3xl font-bold sm:text-4xl">Initialize a Project Environment</h2>
        <p className="text-slate-400 mt-3 max-w-lg mx-auto">Drop your project specs below. Let's engineer a high-fidelity web asset tailored to your needs.</p>
        <form onSubmit={(e) => e.preventDefault()} className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          <input type="text" placeholder="Identity / Name" className="bg-slate-900 border border-cyan-900 rounded-lg p-4 text-sm focus:outline-none focus:border-cyan-400 text-slate-100" />
          <input type="email" placeholder="Contact Email" className="bg-slate-900 border border-cyan-900 rounded-lg p-4 text-sm focus:outline-none focus:border-cyan-400 text-slate-100" />
          <textarea placeholder="Scope Details" rows={4} className="sm:col-span-2 bg-slate-900 border border-cyan-900 rounded-lg p-4 text-sm focus:outline-none focus:border-cyan-400 text-slate-100"></textarea>
          <button className="sm:col-span-2 bg-cyan-500 text-slate-950 font-bold py-4 rounded-lg hover:bg-cyan-400 transition tracking-wide text-sm uppercase">
            Establish Connection
          </button>
        </form>
      </div>
    </section>
  );
}