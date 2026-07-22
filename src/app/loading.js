export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 shadow-2xl shadow-black/30">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-300 border-t-transparent" />
        <span className="text-sm font-medium tracking-wide text-slate-200">
          Loading...
        </span>
      </div>
    </main>
  );
}
