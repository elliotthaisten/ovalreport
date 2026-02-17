export default function Home() {
return (
<main className="min-h-screen bg-black text-white">
{/* Header */}
<header className="border-b border-white/10">
<div className="mx-auto max-w-5xl px-6 py-5 flex items-center justify-between">
<div className="text-lg font-semibold tracking-wide">OVAL REPORT</div>

<nav className="hidden sm:flex gap-6 text-sm text-white/70">
<a className="hover:text-white" href="#rankings">Rankings</a>
<a className="hover:text-white" href="#athletes">Athletes</a>
<a className="hover:text-white" href="#schools">Schools</a>
<a className="hover:text-white" href="#about">About</a>
</nav>

<button className="rounded-md bg-white text-black px-3 py-2 text-sm font-medium hover:bg-white/90">
Submit a Result
</button>
</div>
</header>

{/* Hero */}
<section className="mx-auto max-w-5xl px-6 py-16">
<p className="text-white/60 text-sm tracking-widest uppercase">Track recruiting, done right.</p>
<h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight">
Recruiting rankings that actually make sense for track.
</h1>
<p className="mt-4 max-w-2xl text-white/70">
Event-based rankings, overall stars, and an impact score that shows what a recruit means
for a conference or team — not just a generic “top 100.”
</p>

<div className="mt-8 flex flex-col sm:flex-row gap-3">
<a
href="#rankings"
className="inline-flex justify-center rounded-md bg-white text-black px-4 py-3 text-sm font-semibold hover:bg-white/90"
>
Explore Rankings
</a>
<a
href="#about"
className="inline-flex justify-center rounded-md border border-white/20 px-4 py-3 text-sm font-semibold text-white hover:bg-white/5"
>
How the stars work
</a>
</div>
</section>
{/* Quick cards */}
<section className="mx-auto max-w-5xl px-6 pb-16">
<div className="grid gap-4 sm:grid-cols-3">

<div className="rounded-xl border border-white/10 bg-white/5 p-5">
<div className="text-sm text-white/60">Stars</div>
<div className="mt-2 text-xl font-semibold">Overall + Event Stars</div>
<div className="mt-2 text-sm text-white/70">
One rating for national status, plus event-specific ratings that matter to coaches.
</div>
</div>

<div className="rounded-xl border border-white/10 bg-white/5 p-5">
<div className="text-sm text-white/60">Impact</div>
<div className="mt-2 text-xl font-semibold">Conference Impact Score</div>
<div className="mt-2 text-sm text-white/70">
Shows how much a recruit changes a team’s ceiling in their conference.
</div>
</div>

<div className="rounded-xl border border-white/10 bg-white/5 p-5">
<div className="text-sm text-white/60">Trust</div>
<div className="mt-2 text-xl font-semibold">Results-first rankings</div>
<div className="mt-2 text-sm text-white/70">
Built from verified meet results and consistent conversions — not hype.
</div>
</div>

</div>
</section>

{/* Quick cards */}
<section className="mx-auto max-w-5xl px-6 pb-16">
<div className="grid gap-4 sm:grid-cols-3">
<div className="rounded-xl border border-white/10 bg-white/5 p-5">
<div className="text-sm text-white/60">Stars</div>
<div className="mt-2 text-xl font-semibold">Overall + Event Stars</div>
<div className="mt-2 text-sm text-white/70">
One rating for national status, plus event-specific ratings that matter to coaches.
</div>
</div>

<div className="rounded-xl border border-white/10 bg-white/5 p-5">
<div className="text-sm text-white/60">Impact</div>
<div className="mt-2 text-xl font-semibold">Conference Impact Score</div>
<div className="mt-2 text-sm text-white/70">
Shows how much a recruit changes a team’s ceiling in their conference.
</div>
</div>

<div className="rounded-xl border border-white/10 bg-white/5 p-5">
<div className="text-sm text-white/60">Trust</div>
<div className="mt-2 text-xl font-semibold">Results-first rankings</div>
<div className="mt-2 text-sm text-white/70">
Built from verified meet results and consistent conversions — not hype.
</div>
</div>
</div>
</section>

{/* Rankings preview */}
<section id="rankings" className="mx-auto max-w-5xl px-6 pb-20">
<h2 className="text-2xl font-bold">Rankings Preview</h2>
<p className="mt-2 text-white/70 max-w-2xl">
This will become your real rankings page. For now, we’re just previewing what it will look like.
</p>

<div className="mt-6 rounded-xl border border-white/10 overflow-hidden">
<div className="bg-white/5 px-5 py-3 text-sm text-white/70 flex justify-between">
<span>Top Recruits (Sample)</span>
<span className="text-white/50">Class of 2027</span>
</div>

<div className="divide-y divide-white/10">
{[
{ name: "Athlete A", event: "100m / LJ", stars: "★★★★★", commit: "Uncommitted" },
{ name: "Athlete B", event: "110H / 300H", stars: "★★★★☆", commit: "Committed: TBD" },
{ name: "Athlete C", event: "400m", stars: "★★★★☆", commit: "Uncommitted" },
{ name: "Athlete D", event: "PV", stars: "★★★☆☆", commit: "Uncommitted" },
].map((a) => (
<div key={a.name} className="px-5 py-4 flex items-center justify-between">
<div>
<div className="font-semibold">{a.name}</div>
<div className="text-sm text-white/60">{a.event}</div>
</div>
<div className="text-right">
<div className="font-mono">{a.stars}</div>
<div className="text-sm text-white/60">{a.commit}</div>
</div>
</div>
))}
</div>
</div>
</section>

{/* Footer */}
<footer id="about" className="border-t border-white/10">
<div className="mx-auto max-w-5xl px-6 py-10 text-sm text-white/60">
<div className="flex flex-col sm:flex-row gap-2 sm:justify-between">
<span>© {new Date().getFullYear()} Oval Report</span>
<span>Built for athletes, parents, and coaches.</span>
</div>
</div>
</footer>
</main>
);
}
