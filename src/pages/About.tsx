import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Briefcase, Building2, ChevronRight, Globe, Handshake,
  MapPin, Network, Send, Shield, Store, Target, TrendingUp, Users, Zap,
} from 'lucide-react';

const sections = [
  { id: 'who', label: 'Who we are' },
  { id: 'model', label: 'Model' },
  { id: 'ecosystem', label: 'Ecosystem' },
  { id: 'why', label: 'Why us' },
];

const purpose = [
  {
    key: 'Mission',
    Icon: Target,
    text: 'To empower local entrepreneurs with a comprehensive digital and logistics infrastructure, enabling them to provide essential, high-quality services to their communities while building a profitable, sustainable business.',
  },
  {
    key: 'Vision',
    Icon: Globe,
    text: 'To become the largest and most trusted decentralized service network in India, ensuring that no citizen is left behind in the digital revolution, regardless of their geographic location.',
  },
];

const model = [
  {
    Icon: Briefcase,
    step: '01',
    title: 'B2B2C Approach',
    text: 'We aggregate services from major B2B providers (logistics, banks, government portals) and deliver them to consumers (C) through our localized business partners (B).',
  },
  {
    Icon: Handshake,
    step: '02',
    title: 'Zero Royalty Structure',
    text: 'Unlike traditional franchises that take a monthly cut of your gross sales, eLocal Store operates on a 0% royalty model. You keep the profits you earn.',
    highlight: 'Core advantage',
  },
  {
    Icon: MapPin,
    step: '03',
    title: 'Pincode Exclusivity',
    text: 'We protect your investment by ensuring territorial exclusivity. Only one franchise is approved per pincode, preventing internal competition.',
  },
];

const ecosystem = [
  { Icon: Users, title: 'Customers', text: 'Accessing essential services locally' },
  { Icon: Store, title: 'Partners', text: 'Operating exclusive franchise zones' },
  { Icon: Network, title: 'Providers', text: 'Supplying backend digital services' },
  { Icon: Building2, title: 'Platform', text: 'Connecting all ecosystem layers' },
];

const features = [
  { Icon: Zap, title: 'Ready-to-Use Platform', text: 'Start operating from day one with our fully integrated technological dashboard.' },
  { Icon: Shield, title: 'Trusted Brand', text: 'Leverage a recognized name that commands trust in the local community.' },
  { Icon: TrendingUp, title: 'High Demand Services', text: 'Offer 65+ services that people need and use on a daily basis.' },
  { Icon: Briefcase, title: 'Low Overhead', text: 'Run a high-volume business with manageable operational costs.' },
  { Icon: Users, title: 'Training Support', text: 'Receive comprehensive onboarding and continuous operational guidance.' },
  { Icon: MapPin, title: 'Protected Territory', text: 'Operate with peace of mind in your exclusive pincode zone.' },
];

const words = ['Building', 'Connecting', 'Empowering'];

const heroCss = `
@keyframes rise { from { opacity: 0; transform: translateY(28px); } }
@keyframes floatSoft { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-7px); } }
@keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes spark { from { opacity: 1; } to { transform: translateY(-80vh); opacity: 0; } }
@keyframes fadeSwitch { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
@keyframes pulseDot { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: .4; transform: scale(.8); } }
.rise { animation: rise .8s ease-out both; }
.float-soft { animation: floatSoft 5s ease-in-out infinite; }
.draw { stroke-dasharray: 1; animation: draw 2.5s ease-out both; }
.spark { animation: spark linear infinite; }
.switch-in { animation: fadeSwitch .35s ease-out both; }
.pulse-dot { animation: pulseDot 2s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .rise, .float-soft, .draw, .switch-in, .pulse-dot { animation: none; }
  .spark, .traveller { display: none; }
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

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const { ref, seen } = useInView();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!seen) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / 1500, 0), 1);
      setValue(Math.round(to * t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [seen, to]);

  return (
    <div ref={ref} className="text-4xl xl:text-5xl font-extrabold tabular-nums text-brand-white">
      {value}
      {suffix}
    </div>
  );
}

function RotatingWord() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), 2200);
    return () => clearInterval(timer);
  }, []);
  return (
    <span key={index} className="rise inline-block">
      {words[index]}
    </span>
  );
}

function Heading({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <h2
      className={`text-3xl md:text-4xl font-extrabold uppercase text-center mb-12 ${
        light ? 'text-brand-white' : 'text-brand-black'
      }`}
    >
      {children}
    </h2>
  );
}

export default function About() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('who');
  const [tab, setTab] = useState(0);
  const [node, setNode] = useState(0);
  const [paused, setPaused] = useState(false);
  const [glow, setGlow] = useState({ x: 75, y: 40 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const { Icon: PurposeIcon, text: purposeText, key: purposeKey } = purpose[tab];

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      const current = [...sections]
        .reverse()
        .find(({ id }) => {
          const el = document.getElementById(id);
          return el !== null && el.getBoundingClientRect().top < window.innerHeight / 2;
        });
      setActive(current?.id ?? 'who');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setNode((n) => (n + 1) % ecosystem.length), 3500);
    return () => clearInterval(timer);
  }, [paused]);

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
                About
              </span>
            </nav>

            <h1
              className="rise text-4xl sm:text-6xl lg:text-[min(5vw,10vh)] font-extrabold uppercase leading-none text-brand-white"
              style={{ animationDelay: '.1s' }}
            >
              <RotatingWord /> a connected{' '}
              <span className="block text-brand-red">local service network</span>
            </h1>

            <p
              className="rise mt-5 max-w-xl text-lg text-brand-gray-300"
              style={{ animationDelay: '.2s' }}
            >
              Empowering entrepreneurs and transforming communities by bringing
              essential logistics and digital services directly to every neighborhood.
            </p>

            <div
              className="rise mt-7 flex flex-wrap gap-4"
              style={{ animationDelay: '.3s' }}
            >
              <button
                type="button"
                onClick={() => goTo('model')}
                className="group inline-flex items-center gap-3 rounded-full bg-brand-red px-7 py-3 font-bold uppercase text-brand-white shadow-lg shadow-brand-red/40 transition-transform hover:-translate-y-1"
              >
                Explore model
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <Link
                to="/apply"
                className="inline-flex items-center gap-3 rounded-full border border-brand-white/50 px-7 py-3 font-bold uppercase text-brand-white transition-colors hover:bg-brand-white/10"
              >
                Apply now <Send className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right visual: clean Hub & Spoke layout — no overlapping */}
          <div className="relative hidden h-[480px] w-full items-center justify-center lg:flex">
            {/* Soft glow behind hub */}
            <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-brand-red/25 blur-3xl" />

            {/* Connecting SVG lines from corners to center */}
            <svg
              aria-hidden="true"
              viewBox="0 0 500 480"
              preserveAspectRatio="none"
              fill="none"
              className="absolute inset-0 h-full w-full"
            >
              <path
                d="M70 70 C170 110, 190 190, 250 240"
                stroke="#ff3b47"
                strokeOpacity=".25"
                strokeWidth="2"
                strokeDasharray="5 5"
              />
              <path
                d="M430 90 C340 120, 320 190, 250 240"
                stroke="#ff3b47"
                strokeOpacity=".25"
                strokeWidth="2"
                strokeDasharray="5 5"
              />
              <path
                d="M80 410 C180 370, 200 290, 250 240"
                stroke="#ff3b47"
                strokeOpacity=".25"
                strokeWidth="2"
                strokeDasharray="5 5"
              />
              <path
                d="M425 405 C335 375, 315 290, 250 240"
                stroke="#ff3b47"
                strokeOpacity=".25"
                strokeWidth="2"
                strokeDasharray="5 5"
              />
            </svg>

            {/* 4 Corner Satellite Nodes — positioned outside the center card */}
            {ecosystem.map((item, i) => {
              const cornerPos =
                i === 0
                  ? 'top-2 left-0'
                  : i === 1
                  ? 'top-4 right-0'
                  : i === 2
                  ? 'bottom-8 left-2'
                  : 'bottom-2 right-0';

              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => {
                    setNode(i);
                    setPaused(true);
                    goTo('ecosystem');
                  }}
                  onMouseEnter={() => setNode(i)}
                  className={`float-soft absolute ${cornerPos} z-10 flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold uppercase tracking-wider backdrop-blur-xl transition-all ${
                    node === i
                      ? 'border-brand-red bg-brand-red text-brand-white shadow-lg shadow-brand-red/30 scale-105'
                      : 'border-brand-white/20 bg-brand-black/80 text-brand-white hover:border-brand-red'
                  }`}
                  style={{ animationDelay: `${i * -1.2}s` }}
                >
                  <item.Icon
                    className={`w-4 h-4 ${
                      node === i ? 'text-brand-white' : 'text-brand-red'
                    }`}
                  />
                  {item.title}
                </button>
              );
            })}

            {/* Center 3D Tilt Hub Card — compact so corners stay visible */}
            <div
              onMouseMove={onTilt}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              className="relative z-20 w-[280px] xl:w-[310px]"
            >
              <div
                style={{
                  transform: `perspective(900px) rotateY(${tilt.x * 12}deg) rotateX(${
                    tilt.y * -12
                  }deg)`,
                }}
                className="rounded-3xl border border-brand-white/20 bg-brand-black/80 p-6 xl:p-7 backdrop-blur-xl shadow-2xl transition-transform duration-150"
              >
                <div className="flex items-center justify-between mb-4">
                  <Building2 className="w-14 h-14 text-brand-red" />
                  <span className="flex items-center gap-1.5 rounded-full bg-brand-red/15 border border-brand-red/40 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-red">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-red pulse-dot" />
                    Live Network
                  </span>
                </div>

                <p className="text-xl xl:text-2xl font-extrabold uppercase text-brand-white">
                  One Franchise.
                </p>
                <p className="text-xl xl:text-2xl font-extrabold uppercase text-brand-red">
                  Multiple Services.
                </p>

                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-brand-white/15 pt-4">
                  <div>
                    <CountUp to={65} suffix="+" />
                    <p className="text-xs text-brand-gray-400 uppercase tracking-wider mt-0.5">
                      Services
                    </p>
                  </div>
                  <div>
                    <p className="text-4xl xl:text-5xl font-extrabold text-brand-white">
                      0%
                    </p>
                    <p className="text-xs text-brand-gray-400 uppercase tracking-wider mt-0.5">
                      Royalty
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
              aria-current={active === id ? 'true' : undefined}
              className={`whitespace-nowrap rounded-full px-5 py-2 text-sm font-bold uppercase transition-all ${
                active === id
                  ? 'bg-brand-black text-brand-white scale-105'
                  : 'text-brand-gray-600 hover:text-brand-red'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      {/* ========== WHO WE ARE + MISSION/VISION SWITCH ========== */}
      <section id="who" className="scroll-mt-36 py-20">
        <div className="max-w-6xl mx-auto px-4 grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <h2 className="text-4xl font-extrabold uppercase text-brand-black">
              Who we are
            </h2>
            <div className="my-6 h-1 w-16 bg-brand-red" />
            <p className="mb-5 text-lg leading-relaxed text-brand-gray-600">
              eLocal Store Private Limited is a pioneering aggregator platform designed to
              bridge the gap between essential services and local communities. We operate on
              a unique &ldquo;One Platform, Multiple Services&rdquo; model.
            </p>
            <p className="text-lg leading-relaxed text-brand-gray-600">
              By partnering with local entrepreneurs, we are establishing a nationwide
              network of service points that offer everything from logistics and
              e-commerce delivery to travel bookings, banking, and government citizen
              services.
            </p>
          </Reveal>

          <div className="rounded-3xl bg-brand-gray-50 p-6 md:p-8 shadow-lg">
            <div className="grid grid-cols-2 gap-2 rounded-full bg-brand-white p-1">
              {purpose.map((item, i) => (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={tab === i}
                  onClick={() => setTab(i)}
                  className={`rounded-full py-3 font-bold uppercase transition-all ${
                    tab === i
                      ? 'bg-brand-red text-brand-white shadow'
                      : 'text-brand-gray-600 hover:text-brand-red'
                  }`}
                >
                  {item.key}
                </button>
              ))}
            </div>
            <div key={tab} className="switch-in mt-8 min-h-[14rem]">
              <PurposeIcon className="w-12 h-12 text-brand-red mb-4" />
              <h3 className="text-2xl font-extrabold uppercase text-brand-black mb-3">
                Our {purposeKey}
              </h3>
              <p className="leading-relaxed text-brand-gray-600">{purposeText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== BUSINESS MODEL ========== */}
      <section id="model" className="scroll-mt-36 py-20 bg-brand-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <Heading>Our business model</Heading>
          <p className="-mt-8 mb-12 text-center text-lg text-brand-gray-600">
            We provide the technology, the brand, and the partnerships. You provide the
            local expertise and operations.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {model.map(({ Icon, step, title, text, highlight }, i) => (
              <Reveal key={title} delay={i * 150}>
                <div
                  className={`group relative h-full overflow-hidden rounded-2xl border bg-brand-white p-8 transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl ${
                    highlight ? 'border-brand-red shadow-lg' : 'border-brand-gray-200'
                  }`}
                >
                  <span className="absolute top-4 right-5 text-5xl font-extrabold text-brand-gray-100 group-hover:text-brand-red/10 transition-colors">
                    {step}
                  </span>
                  <div className="mb-6 w-fit rounded-xl bg-brand-red/10 p-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                    <Icon className="w-8 h-8 text-brand-red" />
                  </div>
                  {highlight && (
                    <p className="mb-2 text-sm font-bold uppercase text-brand-red">
                      {highlight}
                    </p>
                  )}
                  <h3 className="mb-3 text-xl font-extrabold uppercase text-brand-black">
                    {title}
                  </h3>
                  <p className="text-brand-gray-600">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== INTERACTIVE ECOSYSTEM ========== */}
      <section
        id="ecosystem"
        className="scroll-mt-36 py-20 bg-brand-black text-brand-white relative overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-brand-red/20 blur-3xl" />
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <Heading light>The eLocal ecosystem</Heading>

          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-4">
            {ecosystem.map(({ Icon, title }, i) => (
              <button
                key={title}
                type="button"
                aria-pressed={node === i}
                onClick={() => {
                  setNode(i);
                  setPaused(true);
                }}
                onMouseEnter={() => setNode(i)}
                className={`rounded-2xl border p-6 transition-all duration-300 ${
                  node === i
                    ? 'border-brand-red bg-brand-red scale-105 shadow-xl shadow-brand-red/30'
                    : 'border-brand-white/20 bg-brand-white/10 hover:border-brand-red/60'
                }`}
              >
                <Icon
                  className={`mx-auto mb-3 w-10 h-10 transition-transform ${
                    node === i ? 'scale-110' : ''
                  }`}
                />
                <span className="font-bold uppercase text-sm">{title}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 flex justify-center gap-1.5">
            {ecosystem.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  node === i ? 'w-8 bg-brand-red' : 'w-3 bg-brand-white/20'
                }`}
              />
            ))}
          </div>

          <p
            key={node}
            aria-live="polite"
            className="switch-in mt-6 rounded-2xl border border-brand-white/20 bg-brand-white/5 p-6 text-center text-xl"
          >
            <span className="font-bold text-brand-red">{ecosystem[node].title}: </span>
            {ecosystem[node].text}
          </p>
        </div>
      </section>

      {/* ========== WHY US ========== */}
      <section id="why" className="scroll-mt-36 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <Heading>Why choose eLocal Store?</Heading>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={(i % 3) * 120}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-brand-gray-200 p-6 hover:border-brand-red transition-colors">
                  <div className="absolute inset-0 origin-bottom scale-y-0 bg-brand-black transition-transform duration-300 group-hover:scale-y-100" />
                  <div className="relative transition-colors group-hover:text-brand-white">
                    <Icon className="mb-4 w-8 h-8 text-brand-red transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                    <h3 className="mb-2 font-bold uppercase text-brand-black group-hover:text-brand-white transition-colors">
                      {title}
                    </h3>
                    <p className="text-sm text-brand-gray-600 transition-colors group-hover:text-brand-gray-300">
                      {text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FINAL CTA ========== */}
      <section className="relative overflow-hidden bg-brand-red py-20 px-4 text-center text-brand-white">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-brand-white/10 blur-3xl" />
        <div className="relative max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold uppercase text-brand-white">
            Join our growing network
          </h2>
          <p className="mt-4 mb-10 text-lg text-brand-white/90">
            Be the digital and logistics hub for your local community. Secure your
            territory today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/apply"
              className="group inline-flex items-center gap-2 rounded-full bg-brand-white px-9 py-4 font-bold uppercase text-brand-black hover:bg-brand-black hover:text-brand-white transition-colors"
            >
              Apply Now
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="rounded-full border-2 border-brand-white px-9 py-4 font-bold uppercase text-brand-white hover:bg-brand-white hover:text-brand-black transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}