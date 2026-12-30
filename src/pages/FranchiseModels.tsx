import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  ArrowRight, ArrowUp, Briefcase, Building2, CheckCircle, ChevronRight,
  DollarSign, FileText, Map, MapPin, Shield, Store, Target, TrendingUp, Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { agreementTenureYears } from '../config/constants';

const sections = [
  { id: 'plans', label: 'Plans' },
  { id: 'compare', label: 'Compare' },
  { id: 'benefits', label: 'Benefits' },
  { id: 'start', label: 'Get Started' },
];

const heroWords = ['Single', 'Multi', 'Exclusive', 'Protected'];

const planData = {
  single: {
    id: 'single-pincode',
    name: 'Single Pincode',
    badge: 'Entry Model',
    price: 180000,
    gst: '18% GST',
    pincodeLimit: 1,
    description: 'Franchise for 1 Preferred Pincode',
    note: 'Subject to pincode availability and approval.',
  },
  multi: {
    id: 'every-new-pincode',
    name: 'Every New Pincode',
    badge: 'Expansion Model',
    price: 50000,
    gst: '18% GST',
    pincodeLimit: 1,
    description: 'Franchise for up to 1 Pincode',
    note: 'Subject to pincode availability and approval.',
  },
};

const commissionData = {
  metro: {
    label: 'Metro Cities',
    amount: 24,
    desc: 'Per eligible parcel delivery in Metro cities',
  },
  nonMetro: {
    label: 'Non - Metro Cities',
    amount: 21,
    desc: 'Per eligible parcel delivery in Non - Metro cities',
  },
};

const heroCss = `
@keyframes rise { from { opacity: 0; transform: translateY(28px); } }
@keyframes float { 50% { transform: translateY(-14px); } }
@keyframes spark { from { opacity: 1; } to { transform: translateY(-80vh); opacity: 0; } }
@keyframes radar { 0% { transform: scale(.6); opacity: .8; } 100% { transform: scale(1.8); opacity: 0; } }
@keyframes pulseRing { 0%, 100% { box-shadow: 0 0 0 0 rgba(220,38,38,.6); } 50% { box-shadow: 0 0 0 12px rgba(220,38,38,0); } }
@keyframes switchIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.rise { animation: rise .8s ease-out both; }
.float { animation: float 6s ease-in-out infinite; }
.spark { animation: spark linear infinite; }
.radar { animation: radar 3s ease-out infinite; }
.pulse-ring { animation: pulseRing 2.2s ease-in-out infinite; }
.switch-in { animation: switchIn .35s ease-out both; }
@media (prefers-reduced-motion: reduce) {
  .rise, .float, .radar, .pulse-ring, .switch-in { animation: none; }
  .spark { display: none; }
}
`;

function useInView() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return { ref, seen };
}

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const { ref, seen } = useInView();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`h-full transition-all duration-700 motion-reduce:transition-none ${
        seen
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8 motion-reduce:opacity-100'
      }`}
    >
      {children}
    </div>
  );
}

function CountUp({
  to,
  prefix = '',
  suffix = '',
}: {
  to: number;
  prefix?: string;
  suffix?: string;
}) {
  const { ref, seen } = useInView();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!seen) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / 1400, 0), 1);
      setValue(Math.round(to * t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

function RotatingWord() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % heroWords.length), 2100);
    return () => clearInterval(timer);
  }, []);
  return (
    <span key={index} className="rise inline-block text-brand-red">
      {heroWords[index]}
    </span>
  );
}

export default function FranchiseModels() {
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('plans');
  const [glow, setGlow] = useState({ x: 75, y: 40 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [showTop, setShowTop] = useState(false);
  const [cityType, setCityType] = useState<'metro' | 'nonMetro'>('metro');

  const activeCommission = commissionData[cityType];

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setShowTop(window.scrollY > 600);
      const current = [...sections]
        .reverse()
        .find(({ id }) => {
          const el = document.getElementById(id);
          return el !== null && el.getBoundingClientRect().top < window.innerHeight / 2;
        });
      setActiveSection(current?.id ?? 'plans');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const moveGlow = (e: MouseEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setGlow({
      x: ((e.clientX - box.left) / box.width) * 100,
      y: ((e.clientY - box.top) / box.height) * 100,
    });
  };

  const onTilt = (e: MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: (e.clientX - box.left) / box.width - 0.5,
      y: (e.clientY - box.top) / box.height - 0.5,
    });
  };

  return (
    <div className="min-h-screen bg-brand-white">
      <style>{heroCss}</style>

      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-brand-red z-[60] transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />

      {/* ========== HERO ========== */}
      <section
        onMouseMove={moveGlow}
        className="relative flex items-center overflow-hidden bg-brand-black text-brand-white pt-24 pb-16 lg:h-[100svh] lg:min-h-[640px] lg:pt-16 lg:pb-0"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_40%,#e5000f_0%,#6b0008_30%,#120002_65%)]" />

        {/* Mouse-following glow */}
        <div
          className="pointer-events-none absolute h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red/30 blur-3xl transition-all duration-300"
          style={{ left: `${glow.x}%`, top: `${glow.y}%` }}
        />

        {/* Rising sparks */}
        {Array.from({ length: 18 }, (_, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="spark absolute bottom-0 h-1.5 w-1.5 rounded-full bg-brand-red"
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 9) * -1}s`,
              animationDuration: `${6 + (i % 5)}s`,
            }}
          />
        ))}

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          {/* Left copy */}
          <div>
            <nav
              aria-label="Breadcrumb"
              className="rise flex items-center gap-2 text-sm text-brand-gray-300 mb-6"
            >
              <Link to="/" className="hover:text-brand-red transition-colors">
                Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span aria-current="page" className="text-brand-white">
                Franchise Plans
              </span>
            </nav>

            <p
              className="rise inline-flex items-center gap-2 rounded-full border border-brand-white/20 bg-brand-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-gray-300 mb-5"
              style={{ animationDelay: '.05s' }}
            >
              <span className="h-2 w-2 rounded-full bg-brand-red pulse-ring" />
              One Franchise · Multiple Services
            </p>

            <h1
              className="rise text-4xl sm:text-6xl lg:text-[min(5vw,9.5vh)] font-extrabold uppercase leading-none text-brand-white"
              style={{ animationDelay: '.1s' }}
            >
              <RotatingWord />
              <span className="block">Territory Plans</span>
            </h1>

            <p
              className="rise mt-5 max-w-xl text-lg text-brand-gray-300"
              style={{ animationDelay: '.2s' }}
            >
              Become a part of the fastest-growing local service network. Clear pricing for
              single and multiple pincode expansion.
            </p>

            <div
              className="rise mt-7 flex flex-wrap gap-4"
              style={{ animationDelay: '.3s' }}
            >
              <button
                type="button"
                onClick={() => goTo('compare')}
                className="group inline-flex items-center gap-3 rounded-full bg-brand-red px-7 py-3 font-bold uppercase text-brand-white shadow-lg shadow-brand-red/40 transition-transform hover:-translate-y-1"
              >
                Compare plans
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <Link
                to="/reserve-pincode"
                className="inline-flex items-center gap-3 rounded-full border border-brand-white/50 px-7 py-3 font-bold uppercase text-brand-white transition-colors hover:bg-brand-white/10"
              >
                Reserve pincode
              </Link>
            </div>
          </div>

          {/* Right visual: radar rings + floating pincode nodes + 3D tilt card */}
          <div className="relative hidden h-[min(60vh,460px)] lg:block">
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-red/30 radar" />
            <div
              className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-white/15 radar"
              style={{ animationDelay: '1s' }}
            />
            <div
              className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-red/20 radar"
              style={{ animationDelay: '2s' }}
            />

            {/* Floating pincode pills */}
            <div className="float absolute top-[8%] left-[6%] rounded-xl border border-brand-white/20 bg-brand-black/70 px-3 py-2 text-xs font-bold uppercase text-brand-white backdrop-blur-xl">
              <MapPin className="inline w-3.5 h-3.5 text-brand-red mr-1" />
              1 Preferred Pincode
            </div>
            <div
              className="float absolute bottom-[10%] right-[4%] rounded-xl border border-brand-red/60 bg-brand-red/20 px-3 py-2 text-xs font-bold uppercase text-brand-white backdrop-blur-xl"
              style={{ animationDelay: '-2s' }}
            >
              <MapPin className="inline w-3.5 h-3.5 text-brand-red mr-1" />
              Every New Pincode
            </div>

            {/* 3D tilt summary card */}
            <div
              onMouseMove={onTilt}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              className="absolute left-1/2 top-1/2 w-full max-w-sm -translate-x-1/2 -translate-y-1/2"
            >
              <div
                style={{
                  transform: `perspective(800px) rotateY(${tilt.x * 14}deg) rotateX(${
                    tilt.y * -14
                  }deg)`,
                }}
                className="rounded-3xl border border-brand-white/20 bg-brand-black/65 p-7 backdrop-blur-xl shadow-2xl transition-transform duration-150"
              >
                <Store className="w-14 h-14 text-brand-red mb-5" />
                <p className="text-xl font-extrabold uppercase text-brand-white">
                  Per Parcel Commission
                </p>
                <p className="mt-1 text-sm text-brand-gray-300">
                  ₹24 Metro · ₹21 Non - Metro
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-brand-white/20 pt-5">
                  <div>
                    <p className="text-3xl font-extrabold text-brand-white">
                      <CountUp to={24} prefix="₹" />
                    </p>
                    <p className="text-xs text-brand-gray-400 uppercase tracking-wider">
                      Metro cities
                    </p>
                  </div>
                  <div>
                    <p className="text-3xl font-extrabold text-brand-red">
                      <CountUp to={21} prefix="₹" />
                    </p>
                    <p className="text-xs text-brand-gray-400 uppercase tracking-wider">
                      Non - Metro cities
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== STICKY SECTION NAV ========== */}
      <nav
        aria-label="On this page"
        className="sticky top-16 z-30 border-b border-brand-gray-200 bg-brand-white/90 backdrop-blur"
      >
        <div className="flex w-max max-w-full mx-auto gap-2 overflow-x-auto px-4 py-3">
          {sections.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => goTo(id)}
              aria-current={activeSection === id ? 'true' : undefined}
              className={`whitespace-nowrap rounded-full px-5 py-2 text-sm font-bold uppercase transition-all ${
                activeSection === id
                  ? 'bg-brand-black text-brand-white scale-105'
                  : 'text-brand-gray-600 hover:text-brand-red'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      {/* ========== PLANS DETAIL ========== */}
      <section id="plans" className="scroll-mt-36 py-20 bg-brand-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase text-brand-black">
              Choose your franchise model
            </h2>
            <div className="w-24 h-1 bg-brand-red mx-auto mt-4" />
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Single Pincode */}
            <Reveal>
              <div className="group relative flex h-full flex-col rounded-3xl border-2 border-brand-gray-200 bg-brand-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-brand-red hover:shadow-2xl">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-gray-50 transition-all duration-300 group-hover:rotate-6 group-hover:bg-brand-black">
                  <MapPin className="h-8 w-8 text-brand-black transition-colors group-hover:text-brand-red" />
                </div>

                <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
                  {planData.single.badge}
                </span>
                <h3 className="mt-1 text-3xl font-extrabold uppercase text-brand-black">
                  {planData.single.name}
                </h3>
                <div className="mt-2 mb-2 text-3xl font-extrabold text-brand-red">
                  <CountUp to={planData.single.price} prefix="₹" />{' '}
                  <span className="text-sm font-medium text-brand-gray-600">
                    + {planData.single.gst}
                  </span>
                </div>
                <p className="mb-6 text-sm font-bold text-brand-gray-600">
                  {planData.single.description}
                </p>

                <ul className="mb-8 space-y-4 flex-1">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                    <span className="font-medium text-brand-gray-600">
                      Exclusive rights to <strong className="text-brand-black">1 Preferred Pincode</strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                    <span className="font-medium text-brand-gray-600">
                      Unlimited Delivery Riders access
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                    <span className="font-medium text-brand-gray-600">
                      {planData.single.note}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                    <span className="font-medium text-brand-gray-600">
                      Access to all 65+ digital and logistics services
                    </span>
                  </li>
                </ul>

                <Link
                  to="/reserve-pincode"
                  className="group/btn flex w-full items-center justify-center gap-2 rounded-full bg-brand-black py-4 font-bold uppercase tracking-widest text-brand-white transition-colors hover:bg-brand-red"
                >
                  Reserve Pincode
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </Reveal>

            {/* Every New Pincode */}
            <Reveal delay={120}>
              <div className="group relative flex h-full flex-col rounded-3xl border-2 border-brand-red bg-brand-white p-8 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="absolute top-0 right-0 rounded-bl-2xl bg-brand-red px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-white">
                  {planData.multi.badge}
                </div>

                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-red/10 transition-all duration-300 group-hover:rotate-6 group-hover:bg-brand-red">
                  <Map className="h-8 w-8 text-brand-red transition-colors group-hover:text-brand-white" />
                </div>

                <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
                  Expansion Plan
                </span>
                <h3 className="mt-1 text-3xl font-extrabold uppercase text-brand-black">
                  {planData.multi.name}
                </h3>
                <div className="mt-2 mb-2 text-3xl font-extrabold text-brand-red">
                  <CountUp to={planData.multi.price} prefix="₹" />{' '}
                  <span className="text-sm font-medium text-brand-gray-600">
                    + {planData.multi.gst}
                  </span>
                </div>
                <p className="mb-6 text-sm font-bold text-brand-gray-600">
                  {planData.multi.description}
                </p>

                <ul className="mb-8 space-y-4 flex-1">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                    <span className="font-medium text-brand-gray-600">
                      Add <strong className="text-brand-black">every new pincode</strong> at ₹50,000 + GST
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                    <span className="font-medium text-brand-gray-600">
                      Unlimited Delivery Riders access across all zones
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                    <span className="font-medium text-brand-gray-600">
                      {planData.multi.note}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-red" />
                    <span className="font-medium text-brand-gray-600">
                      Highest volume processing capacity
                    </span>
                  </li>
                </ul>

                <Link
                  to="/reserve-pincode"
                  className="group/btn flex w-full items-center justify-center gap-2 rounded-full bg-brand-red py-4 font-bold uppercase tracking-widest text-brand-white transition-colors hover:bg-brand-black"
                >
                  Reserve New Pincode
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ========== PLAN COMPARISON ========== */}
      <section id="compare" className="scroll-mt-36 py-20 bg-brand-gray-50 border-t border-brand-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase text-brand-black">
              Plan Comparison
            </h2>
            <div className="w-24 h-1 bg-brand-red mx-auto mt-4" />
          </div>

          <div className="overflow-x-auto rounded-2xl border border-brand-gray-200 bg-brand-white shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="p-4 border-b-2 border-brand-gray-200 bg-brand-white text-brand-black font-extrabold uppercase tracking-widest w-1/3">
                    Feature
                  </th>
                  <th className="p-4 border-b-2 border-brand-gray-200 bg-brand-white text-brand-black font-extrabold uppercase tracking-widest w-1/3 text-center">
                    Single Pincode
                  </th>
                  <th className="p-4 border-b-2 border-brand-red bg-brand-red text-brand-white font-extrabold uppercase tracking-widest w-1/3 text-center">
                    Every New Pincode
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="transition-colors hover:bg-brand-gray-50">
                  <td className="p-4 border-b border-brand-gray-100 font-bold text-brand-black">
                    Investment (Base)
                  </td>
                  <td className="p-4 border-b border-brand-gray-100 text-center font-medium text-brand-gray-600">
                    ₹1,80,000 + 18% GST
                  </td>
                  <td className="p-4 border-b border-brand-gray-100 text-center font-bold text-brand-red">
                    ₹50,000 + 18% GST
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-brand-gray-50">
                  <td className="p-4 border-b border-brand-gray-100 font-bold text-brand-black">
                    Territory Coverage
                  </td>
                  <td className="p-4 border-b border-brand-gray-100 text-center font-medium text-brand-gray-600">
                    1 Preferred Pincode
                  </td>
                  <td className="p-4 border-b border-brand-gray-100 text-center font-bold text-brand-red">
                    Up to 1 New Pincode
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-brand-gray-50">
                  <td className="p-4 border-b border-brand-gray-100 font-bold text-brand-black">
                    Per Parcel Commission
                  </td>
                  <td className="p-4 border-b border-brand-gray-100 text-center font-medium text-brand-gray-600">
                    ₹24 Metro / ₹21 Non - Metro
                  </td>
                  <td className="p-4 border-b border-brand-gray-100 text-center font-bold text-brand-red">
                    ₹24 Metro / ₹21 Non - Metro
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-brand-gray-50">
                  <td className="p-4 border-b border-brand-gray-100 font-bold text-brand-black">
                    Rider Access
                  </td>
                  <td className="p-4 border-b border-brand-gray-100 text-center font-medium text-brand-gray-600">
                    Unlimited
                  </td>
                  <td className="p-4 border-b border-brand-gray-100 text-center font-bold text-brand-red">
                    Unlimited
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-brand-gray-50">
                  <td className="p-4 font-bold text-brand-black">Approval</td>
                  <td className="p-4 text-center font-medium text-brand-gray-600">
                    Subject to availability &amp; approval
                  </td>
                  <td className="p-4 text-center font-bold text-brand-red">
                    Subject to availability &amp; approval
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ========== BENEFITS & COMMISSION ========== */}
      <section id="benefits" className="scroll-mt-36 py-20 bg-brand-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-14 lg:gap-20">
            {/* Benefits */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="rounded-xl bg-brand-red/10 p-3">
                  <Briefcase className="w-7 h-7 text-brand-red" />
                </div>
                <h2 className="text-3xl font-extrabold uppercase text-brand-black">
                  Franchise Benefits
                </h2>
              </div>

              <div className="space-y-5">
                {[
                  {
                    Icon: Target,
                    title: 'Zero Royalty Model',
                    text: "You keep what you earn. We don't charge monthly royalty fees on your revenue.",
                  },
                  {
                    Icon: Users,
                    title: 'Comprehensive Training',
                    text: 'Full onboarding training provided for you and your staff on the unified platform.',
                  },
                  {
                    Icon: Shield,
                    title: 'Territory Protection',
                    text: 'Exclusive rights to your approved pincodes ensure you face no internal competition.',
                  },
                ].map(({ Icon, title, text }, i) => (
                  <Reveal key={title} delay={i * 100}>
                    <div className="group flex items-start gap-4 rounded-2xl border border-brand-gray-200 p-5 transition-all hover:-translate-y-1 hover:border-brand-red hover:shadow-lg">
                      <div className="rounded-xl bg-brand-gray-50 p-3 transition-colors group-hover:bg-brand-red">
                        <Icon className="h-6 w-6 text-brand-black transition-colors group-hover:text-brand-white" />
                      </div>
                      <div>
                        <h4 className="font-extrabold uppercase text-brand-black">
                          {title}
                        </h4>
                        <p className="mt-1 text-sm font-medium text-brand-gray-600">
                          {text}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Commission & Agreement */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="rounded-xl bg-brand-red/10 p-3">
                  <DollarSign className="w-7 h-7 text-brand-red" />
                </div>
                <h2 className="text-3xl font-extrabold uppercase text-brand-black">
                  Commission &amp; Agreement
                </h2>
              </div>

              <div className="space-y-6">
                <Reveal>
                  <div className="rounded-2xl bg-brand-black p-7 text-brand-white shadow-xl">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <h4 className="font-bold uppercase tracking-wider text-brand-gray-300">
                        Per Parcel Commission
                      </h4>
                      <div className="flex rounded-full bg-brand-white/10 p-1">
                        {(['metro', 'nonMetro'] as const).map((key) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setCityType(key)}
                            className={`rounded-full px-3 py-1 text-xs font-bold uppercase transition-colors ${
                              cityType === key
                                ? 'bg-brand-red text-brand-white'
                                : 'text-brand-gray-300 hover:text-brand-white'
                            }`}
                          >
                            {key === 'metro' ? 'Metro' : 'Non - Metro'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div key={cityType} className="switch-in flex items-baseline gap-3">
                      <span className="text-5xl font-extrabold text-brand-red">
                        <CountUp to={activeCommission.amount} prefix="₹" />
                      </span>
                      <span className="font-medium text-brand-gray-300">
                        for {activeCommission.label}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-brand-gray-400">
                      {activeCommission.desc}
                    </p>
                    <p className="mt-3 text-xs italic text-brand-gray-400">
                      *Subject to terms &amp; conditions
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={120}>
                  <div className="rounded-2xl border border-brand-gray-200 bg-brand-gray-50 p-7">
                    <h4 className="font-bold uppercase text-brand-black mb-4">
                      Agreement Terms
                    </h4>
                    <ul className="space-y-4">
                      <li className="flex items-center gap-3 text-sm">
                        <FileText className="h-5 w-5 shrink-0 text-brand-red" />
                        <span className="font-medium text-brand-gray-600">
                          Standard{' '}
                          <strong className="text-brand-black">
                            {agreementTenureYears}-Year
                          </strong>{' '}
                          Agreement Tenure
                        </span>
                      </li>
                      <li className="flex items-center gap-3 text-sm">
                        <TrendingUp className="h-5 w-5 shrink-0 text-brand-red" />
                        <span className="font-medium text-brand-gray-600">
                          Renewable upon satisfactory performance
                        </span>
                      </li>
                      <li className="flex items-center gap-3 text-sm">
                        <Building2 className="h-5 w-5 shrink-0 text-brand-red" />
                        <span className="font-medium text-brand-gray-600">
                          Subject to pincode availability and approval
                        </span>
                      </li>
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FINAL CTA ========== */}
      <section
        id="start"
        className="scroll-mt-36 py-24 bg-brand-black text-brand-white relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-brand-red/10" />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-brand-red/30 blur-3xl" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 uppercase text-brand-white">
            Ready to Secure Your Pincode?
          </h2>
          <p className="text-xl text-brand-gray-300 mb-10 font-medium">
            Check the availability of your preferred territory and begin the application
            process today. Pincodes are allocated on a first-come, first-served basis.
          </p>
          <div className="flex flex-wrap gap-6 justify-center">
            <Link
              to="/reserve-pincode"
              className="group inline-flex items-center gap-2 bg-brand-red text-brand-white px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-brand-white hover:text-brand-black transition-colors"
            >
              Check Availability
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/apply"
              className="border-2 border-brand-white text-brand-white px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-brand-white hover:text-brand-black transition-colors"
            >
              Start Application
            </Link>
          </div>
        </div>
      </section>

      {/* Back to top */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-28 right-8 z-40 rounded-full bg-brand-black p-3 text-brand-white shadow-lg hover:bg-brand-red transition-colors"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}