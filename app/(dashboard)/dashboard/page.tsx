'use client';

function StatCard({
  title,
  value,
  icon,
  accent,
  sub,
}: {
  title: string;
  value: string;
  icon: string;
  accent: string;
  sub: string;
}) {
  return (
    <div className="relative rounded-2xl border border-white/8 bg-gray-900/60 backdrop-blur-sm overflow-hidden p-6 group hover:border-white/15 transition-all duration-300">
      {/* Accent bar top */}
      <div
        className="absolute top-0 left-0 w-full h-[3px]"
        style={{ background: accent }}
      />

      {/* Glow effect */}
      <div
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-2xl"
        style={{ background: accent }}
      />

      {/* Icon */}
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4"
        style={{ background: `${accent.replace('linear-gradient', 'linear-gradient')}`, opacity: 1 }}
      >
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
          style={{ background: accent }}
        >
          {icon}
        </div>
      </div>

      <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-1">{title}</p>
      <p className="text-3xl font-extrabold text-white tracking-tight">{value}</p>
      <p className="text-xs text-gray-600 mt-1">{sub}</p>
    </div>
  );
}

const STATS = [
  {
    title: 'Total Users',
    value: '1,250',
    icon: '👥',
    accent: 'linear-gradient(135deg, #7c3aed, #ec4899)',
    sub: '+12% this month',
  },
  {
    title: 'Products',
    value: '320',
    icon: '📦',
    accent: 'linear-gradient(135deg, #2563eb, #06b6d4)',
    sub: '18 added this week',
  },
  {
    title: 'Games',
    value: '540',
    icon: '🎮',
    accent: 'linear-gradient(135deg, #f97316, #ec4899)',
    sub: 'Powered by RAWG API',
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-10">

      {/* ── HERO ───────────────────────────────────────── */}
      <div
        className="relative rounded-3xl overflow-hidden p-10"
        style={{
          background: 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 45%, #ec4899 100%)',
          boxShadow: '0 0 60px rgba(124,58,237,0.35)',
        }}
      >
        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 80%, rgba(255,255,255,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          }}
        />

        {/* Decorative circles */}
        <div className="absolute -top-12 -right-12 w-52 h-52 rounded-full bg-white/5 border border-white/10" />
        <div className="absolute -bottom-16 -right-4 w-72 h-72 rounded-full bg-white/5 border border-white/10" />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-white/80 text-xs font-semibold tracking-wider uppercase mb-4 border border-white/20">
            ✦ Admin Panel
          </span>

          <h1 className="text-4xl font-black text-white tracking-tight leading-tight">
            Welcome back 👋
          </h1>
          <p className="text-white/70 mt-2 text-base max-w-md leading-relaxed">
            Monitor your platform, manage products and explore games — all in one place.
          </p>

          <div className="flex items-center gap-6 mt-7 pt-6 border-t border-white/15">
            {['🚀 Fast', '🔒 Secure', '📡 Real‑time'].map(tag => (
              <span key={tag} className="text-sm text-white/60 font-medium">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── STATS ──────────────────────────────────────── */}
      <div>
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-4">
          Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STATS.map(stat => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>
      </div>

      {/* ── INSIGHT ────────────────────────────────────── */}
      <div className="rounded-2xl border border-white/8 bg-gray-900/60 backdrop-blur-sm p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
        {/* Icon side */}
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #1e1b4b, #312e81)' }}
        >
          🛰️
        </div>

        {/* Text side */}
        <div className="flex-1">
          <h3 className="text-base font-bold text-white tracking-tight">System Insight</h3>
          <p className="text-sm text-gray-500 mt-1 leading-relaxed">
            Your dashboard is fully operational. Manage users, products and games with live data — no refresh needed.
          </p>
        </div>

        {/* Status pill */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex-shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          All Systems Online
        </div>
      </div>

    </div>
  );
}
