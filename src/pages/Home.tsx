import { useEffect, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp, Building2, Download, Handshake, MapPin, Package, Plus, Store, TrendingUp, Trophy, Users } from 'lucide-react';

const perks = [
  { Icon: TrendingUp, label: 'Right Investment' },
  { Icon: Users, label: 'Growing Demand' },
  { Icon: Handshake, label: 'Grow With Us' },
];

// Numbers copied from the mockup. Replace with real figures before publishing.
const stats = [
  { Icon: Building2, value: 1000, label: 'Franchise Partners' },
  { Icon: Users, value: 50000, label: 'Happy Customers' },
  { Icon: Store, value: 500, label: 'Service Centers' },
  { Icon: Trophy, value: 65, label: 'Cities Across India' },
];

const routes = ['M40 120 Q160 0 300 90', 'M300 90 Q390 20 470 80', 'M110 170 Q180 60 300 90'];
const pins = [[40, 120], [300, 90], [470, 80], [110, 170]];

const css = `
@keyframes rise { from { opacity: 0; transform: translateY(28px); } }
@keyframes float { 50% { transform: translateY(-10px); } }
@keyframes dash { to { stroke-dashoffset: -40; } }
@keyframes grow { from { width: 0; } }
@keyframes streak { from { stroke-dashoffset: 1000; } to { stroke-dashoffset: 0; } }
.rise { animation: rise .8s ease-out both; }
.float { animation: float 6s ease-in-out infinite; }
.dash { stroke-dasharray: 6 4; animation: dash 1.5s linear infinite; }
.grow { animation: grow 1.6s .8s ease-out both; }
.streak { stroke-dasharray: 180 320; animation: streak 5s linear infinite; }
@media (prefers-reduced-motion: reduce) { .rise, .float, .dash, .grow, .streak { animation: none; } }
`;

function useCount(target: number) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const t = Math.min(Math.max((now - start) / 1800, 0), 1);
      setValue(Math.round(target * (1 - (1 - t) ** 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return value.toLocaleString('en-US');
}

function Stat({ Icon, value, label }: (typeof stats)[number]) {
  const shown = useCount(value);
  return (
    <div className="flex items-center gap-4 p-3 lg:py-2 lg:justify-center lg:border-r lg:border-brand-white/20 lg:last:border-0">
      <Icon className="h-10 w-10 shrink-0 text-brand-red" />
      <div>
        <p className="text-2xl font-extrabold tabular-nums">{shown}+</p>
        <p className="text-sm text-brand-gray-300">{label}</p>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const [move, setMove] = useState({ x: 0, y: 0 });
  const deliveries = useCount(142);
  const parcels = useCount(56);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setMove({ x: (e.clientX - box.left) / box.width - 0.5, y: (e.clientY - box.top) / box.height - 0.5 });
  };
  const shift = (depth: number) => ({ transform: `translate(${move.x * depth}px, ${move.y * depth}px)` });

  return (
    <section onMouseMove={onMove} className="relative flex flex-col overflow-hidden bg-brand-white pt-28 pb-10 lg:h-[100svh] lg:min-h-[640px] lg:pt-24 lg:pb-4">
      <style>{css}</style>

      {/* Background: red glow, dark base, moving light trails */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_55%,#e5000f_0%,#7a0008_28%,transparent_62%)]" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-brand-black via-brand-black/70 to-transparent" />
      <svg aria-hidden="true" viewBox="0 0 1600 500" preserveAspectRatio="none" className="absolute bottom-0 h-2/3 w-full" fill="none">
        {[0, 35, 70].map((offset, i) => (
          <g key={offset} transform={`translate(0 ${offset})`}>
            <path d="M-20 430 C500 390 900 330 700 180 S1100 40 1620 20" stroke="#e5000f" strokeOpacity=".3" strokeWidth="3" />
            <path d="M-20 430 C500 390 900 330 700 180 S1100 40 1620 20" stroke="#ff3b47" strokeWidth="4" className="streak" style={{ animationDelay: `${i * -1.6}s` }} />
          </g>
        ))}
      </svg>

      {/* Dotted map with delivery routes */}
      <svg aria-hidden="true" viewBox="0 0 520 220" style={shift(-18)} className="absolute left-[40%] top-24 hidden w-[min(34vw,66vh)] transition-transform duration-200 lg:block" fill="none">
        <defs>
          <pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#9ca3af" /></pattern>
        </defs>
        <path fill="url(#dots)" d="M20 60l90-35 55 25-35 45-30 10-10 30-25-25-40-15zM120 135l45 10 10 30-30 45-15-45zM230 40l60-20 30 30-50 25zM240 90l60 5 15 40-35 55-30-60zM310 30l120-10 80 35-40 30-30 45-30-30-45 15-40-40zM420 155l55-8 20 35-50 12z" />
        {routes.map((d) => <path key={d} d={d} stroke="#e5000f" strokeWidth="1.5" className="dash" />)}
        {pins.map(([x, y]) => (
          <g key={`${x}-${y}`} fill="#e5000f">
            <circle cx={x} cy={y} r="4" />
            <circle cx={x} cy={y} r="9" opacity=".35" className="animate-ping" style={{ transformBox: 'fill-box', transformOrigin: 'center' }} />
          </g>
        ))}
      </svg>

      <img src="/hero/store.png" alt="" style={shift(14)} className="absolute right-0 top-20 hidden w-[min(34vw,66vh)] transition-transform duration-200 lg:block" />
      <img src="/hero/parcels.png" alt="" style={shift(24)} className="absolute bottom-24 left-0 hidden w-32 transition-transform duration-200 xl:block" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-6 lg:px-8">
        <div className="grid flex-1 items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-8">
          <div>
            <p className="rise text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-brand-red">Your Local • Digital • Growth Partner</p>
            <h1 className="rise mt-3 text-4xl sm:text-6xl lg:text-[min(4.2vw,9vh)] font-black uppercase leading-[1.02] text-brand-black" style={{ animationDelay: '.1s' }}>
              <span className="block lg:whitespace-nowrap">Start your own</span> <span className="block text-brand-red">Multi-Service</span> Business
            </h1>
            <p className="rise mt-3 max-w-lg text-lg font-medium text-brand-black" style={{ animationDelay: '.2s' }}>
              One Platform. Multiple Services. One Powerful Business Opportunity.
            </p>
            <ul className="rise mt-4 flex flex-wrap gap-x-6 gap-y-3" style={{ animationDelay: '.3s' }}>
              {perks.map(({ Icon, label }) => (
                <li key={label} className="flex items-center gap-2 text-sm font-bold uppercase text-brand-black">
                  <Icon className="h-5 w-5 text-brand-red" /> {label}
                </li>
              ))}
            </ul>
            <div className="rise mt-5 flex max-w-lg flex-wrap gap-3" style={{ animationDelay: '.4s' }}>
              <Link to="/franchise-models" className="group flex items-center gap-4 rounded-full bg-brand-red py-2 pl-7 pr-3 font-bold uppercase text-brand-white shadow-lg shadow-brand-red/40 transition-transform hover:-translate-y-1">
                Explore Franchise
                <span className="rounded-full bg-brand-white p-1.5 text-brand-red transition-transform group-hover:translate-x-1"><ArrowRight className="h-5 w-5" /></span>
              </Link>
              <Link to="/reserve-pincode" className="flex items-center gap-4 rounded-full border border-brand-red bg-brand-white/80 px-7 py-2.5 font-bold uppercase text-brand-black transition-transform hover:-translate-y-1">
                Reserve Pincode <MapPin className="h-5 w-5" />
              </Link>
              {/* Put your brochure at public/brochure.pdf */}
              <a href="/brochure.pdf" download className="flex items-center gap-3 rounded-full bg-brand-black px-8 py-3 font-bold uppercase text-brand-white transition-transform hover:-translate-y-1">
                <Download className="h-5 w-5" /> Download Brochure
              </a>
            </div>
          </div>

          {/* Dashboard card */}
          <div className="rise w-full lg:max-w-xl lg:self-end lg:justify-self-end lg:pb-3" style={{ animationDelay: '.5s' }}>
            <div className="float rounded-3xl border border-brand-red/50 bg-brand-black/85 p-5 text-brand-white shadow-2xl shadow-brand-red/40 backdrop-blur-xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="flex items-center gap-3 text-lg font-bold text-brand-white"><span className="h-2.5 w-2.5 animate-pulse rounded-full bg-brand-red" />Logistics & Digital Services</h2>
                  <p className="text-brand-gray-400">Franchise Network Dashboard</p>
                </div>
                <Link to="/services" aria-label="View services" className="rounded-full bg-brand-red p-3 transition-transform hover:rotate-[-45deg]"><ArrowRight className="h-5 w-5" /></Link>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {[
                  { Icon: Package, label: 'Active Deliveries', value: deliveries, change: '12%', tone: 'border-brand-white/20 bg-brand-white/5' },
                  { Icon: Plus, label: 'New Parcels', value: `+${parcels}`, change: '8%', tone: 'border-brand-red/60 bg-brand-red/20' },
                ].map(({ Icon, label, value, change, tone }) => (
                  <div key={label} className={`flex items-center gap-4 rounded-xl border p-3 ${tone}`}>
                    <Icon className="h-10 w-10 shrink-0" />
                    <div>
                      <p className="text-xs font-bold uppercase">{label}</p>
                      <p className="flex items-center gap-3 text-3xl font-extrabold tabular-nums">{value}
                        <span className="flex items-center text-sm text-green-400"><ArrowUp className="h-4 w-4" />{change}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              {[
                { status: 'On Track', width: '70%', dot: 'bg-green-500' },
                { status: 'In Progress', width: '40%', dot: 'bg-orange-500' },
              ].map(({ status, width, dot }) => (
                <div key={status} className="mt-2 flex items-center gap-4 rounded-xl bg-brand-white/5 p-2">
                  <span className="h-8 w-8 shrink-0 rounded-md bg-brand-white/20" />
                  <div className="h-2 w-40 max-w-full rounded-full bg-brand-white/30"><div className="grow h-full rounded-full bg-brand-red" style={{ width }} /></div>
                  <span className="ml-auto flex items-center gap-2 whitespace-nowrap text-sm"><span className={`h-2.5 w-2.5 rounded-full ${dot}`} />{status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rise mt-10 grid lg:mt-3 rounded-3xl border border-brand-white/20 bg-brand-black/70 p-1 text-brand-white backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-4" style={{ animationDelay: '.7s' }}>
          {stats.map((item) => <Stat key={item.label} {...item} />)}
        </div>
      </div>

    </section>
  );
}
