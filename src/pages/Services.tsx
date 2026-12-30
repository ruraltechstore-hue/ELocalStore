import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Award, BookOpen, Briefcase, Building, Bus, Calculator, Car, ChevronDown, ChevronRight, CloudRain,
  Code, Cpu, CreditCard, Database, DollarSign, FileCheck, FileText, Globe, GraduationCap, Hotel, Landmark,
  Network, Package, PiggyBank, Plane, Play, Receipt, Search, ShoppingCart, Smartphone, Sprout,
  Tractor, TrainFront, TrendingUp, Truck, Wheat, type LucideIcon,
} from 'lucide-react';

type Row = [LucideIcon, string, string];
interface Category { id: string; name: string; Icon: LucideIcon; services: Row[] }

const categories: Category[] = [
  { id: 'banking', name: 'Banking & Financial', Icon: CreditCard, services: [
    [CreditCard, 'Credit Card Bill Payment', 'All banks supported'], [PiggyBank, 'Loan EMI Payment', 'Home, car, personal loans'],
    [TrendingUp, 'Insurance Premium Payment', 'Life, health, vehicle insurance'], [Database, 'FASTag Recharge', 'All banks FASTag'],
    [Calculator, 'Mutual Fund Investments', 'SIP and lumpsum'], [DollarSign, 'Money Transfer Services', 'Domestic transfers'],
    [CreditCard, 'AEPS Services', 'Cash withdrawal & deposits']] },
  { id: 'tax', name: 'Tax & Business', Icon: FileText, services: [
    [FileText, 'Income Tax Return Filing', 'ITR 1-4 filing support'], [Receipt, 'GST Registration', 'New GST registration'],
    [FileCheck, 'GST Return Filing', 'GSTR filing services'], [Briefcase, 'Company Registration', 'Private limited, LLP'],
    [Landmark, 'MSME/Udyam Registration', 'Udyog Aadhaar registration'], [FileText, 'TAN/TDS Services', 'TAN application & TDS return'],
    [Award, 'Trademark Registration', 'Brand protection services']] },
  { id: 'travel', name: 'Travel & Tickets', Icon: Plane, services: [
    [Plane, 'Flight Booking', 'Domestic and international'], [TrainFront, 'Railway Ticket Booking', 'IRCTC bookings'],
    [Bus, 'Bus Ticket Booking', 'All operators nationwide'], [Hotel, 'Hotel Reservations', 'Budget to luxury hotels'],
    [Car, 'Cab Booking', 'Ola, Uber integration'], [Plane, 'Travel Insurance', 'Domestic & international']] },
  { id: 'logistics', name: 'E-commerce & Logistics', Icon: ShoppingCart, services: [
    [Package, 'Flipkart Delivery Partner', 'Last mile delivery'], [ShoppingCart, 'Swiggy Food Delivery', 'Food delivery partner'],
    [ShoppingCart, 'Zomato Delivery', 'Restaurant delivery'], [Package, 'Zepto Quick Commerce', '10-min delivery partner'],
    [Truck, 'Porter Logistics', 'Intra-city logistics'], [Package, 'Ecom Express Pickup', 'E-commerce shipments']] },
  { id: 'education', name: 'Education & Skills', Icon: GraduationCap, services: [
    [BookOpen, 'Exam Form Submission', 'Board, competitive exams'], [Award, 'Online Course Enrollment', 'Skill development courses'],
    [GraduationCap, 'Education Loan Assistance', 'Documentation support'], [FileCheck, 'Certificate Attestation', 'Document verification'],
    [BookOpen, 'Library Card Services', 'Digital library access']] },
  { id: 'government', name: 'Government & Citizen', Icon: Building, services: [
    [FileText, 'PAN Card Application', 'New & correction'], [CreditCard, 'Aadhaar Services', 'Update, print, verify'],
    [FileCheck, 'Passport Services', 'Application assistance'], [Car, 'Driving License', 'Apply & renew'],
    [Building, 'Voter ID Services', 'New & corrections'], [FileText, 'Ration Card Services', 'Application & updates'],
    [Receipt, 'Birth/Death Certificate', 'Certificate services'], [Landmark, 'Property Tax Payment', 'Municipal tax payment']] },
  { id: 'agriculture', name: 'Agriculture & Farmer', Icon: Sprout, services: [
    [Wheat, 'Crop Insurance', 'PM Fasal Bima Yojana'], [Tractor, 'Kisan Credit Card', 'KCC application support'],
    [Sprout, 'Soil Testing Services', 'Lab analysis booking'], [CloudRain, 'Weather Advisory', 'Forecast & alerts'],
    [DollarSign, 'Mandi Price Updates', 'Real-time rates'], [FileCheck, 'Subsidy Applications', 'Government schemes']] },
  { id: 'digital', name: 'Digital & Technical', Icon: Smartphone, services: [
    [Code, 'Website Development', 'Business website setup'], [Cpu, 'Software Solutions', 'Custom software'],
    [Globe, 'Digital Marketing', 'SEO, social media'], [Smartphone, 'Mobile App Development', 'Android & iOS'],
    [Database, 'Data Entry Services', 'Bulk data processing'], [FileText, 'Typing & Printing', 'Document services'],
    [Award, 'Graphic Design', 'Logo, banner design']] },
];

const tiles: [LucideIcon, string, string][] = [
  [Truck, 'Logistics', 'logistics'], [ShoppingCart, 'E-Commerce', 'logistics'], [Plane, 'Travel', 'travel'],
  [Smartphone, 'Digital', 'digital'], [Building, 'Government', 'government'], [Sprout, 'Agriculture', 'agriculture'],
];

const featured = [['travel', 'Flight Booking'], ['tax', 'Income Tax Return Filing'], ['banking', 'FASTag Recharge'],
  ['logistics', 'Flipkart Delivery Partner'], ['government', 'PAN Card Application'], ['digital', 'Website Development']];

const css = `
@keyframes rise { from { opacity: 0; transform: translateY(30px); } }
@keyframes float { 50% { transform: translateY(-12px); } }
@keyframes sway { 50% { transform: translateX(-4%) scaleY(1.08); } }
.rise { animation: rise .8s ease-out both; }
.float { animation: float 6s ease-in-out infinite; }
.sway { animation: sway 9s ease-in-out infinite; transform-origin: bottom; }
@media (prefers-reduced-motion: reduce) { .rise, .float, .sway { animation: none; } }
`;

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setSeen(true); });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`h-full transition-all duration-700 ${seen ? 'opacity-100' : 'opacity-0 translate-y-8'}`}>
      {children}
    </div>
  );
}

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function Services() {
  const [open, setOpen] = useState<string | null>('banking');
  const [term, setTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const query = term.trim().toLowerCase();

  const results = categories
    .filter((c) => filter === 'all' || c.id === filter)
    .map((c) => ({ ...c, services: c.services.filter(([, name, text]) => `${name} ${text}`.toLowerCase().includes(query)) }))
    .filter((c) => c.services.length > 0);
  const count = results.reduce((sum, c) => sum + c.services.length, 0);

  const show = (id: string) => {
    setTerm('');
    setFilter('all');
    setOpen(id);
    setTimeout(() => go(`cat-${id}`), 50);
  };

  return (
    <div className="min-h-screen bg-brand-white">
      <style>{css}</style>

      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-black text-brand-white pt-36 pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,#e5000f_0%,#6b0008_30%,#120002_65%)]" />
        <svg aria-hidden="true" viewBox="0 0 1600 300" preserveAspectRatio="none" className="sway absolute bottom-0 h-72 w-full">
          <path d="M0 260 C500 300 900 60 1600 90 V300 H0Z" fill="#e5000f" opacity=".25" />
          <path d="M0 290 C600 280 1100 200 1600 130 V300 H0Z" fill="#1a0003" opacity=".8" />
        </svg>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="rise inline-flex items-center gap-3 rounded-full border border-brand-white/20 px-5 py-2 text-sm font-bold uppercase">
              <span className="h-3 w-3 animate-pulse rounded-full bg-brand-red" /> Our Services
            </p>
            <h1 className="rise mt-6 text-4xl font-extrabold uppercase leading-none text-brand-white sm:text-6xl xl:text-7xl" style={{ animationDelay: '.1s' }}>
              <span className="block font-light">One Platform.</span> Multiple <span className="block text-brand-red">Services.</span>
            </h1>
            <p className="rise mt-6 max-w-xl text-lg text-brand-gray-300" style={{ animationDelay: '.2s' }}>
              eLocal Store brings multiple everyday services together through a connected local business and franchise network. Explore the range of services available.
            </p>
            <div className="rise mt-8 flex flex-wrap gap-4" style={{ animationDelay: '.3s' }}>
              <button type="button" onClick={() => go('directory')} className="group flex items-center gap-4 rounded-full bg-brand-red py-3 pl-8 pr-4 font-bold text-brand-white shadow-lg shadow-brand-red/40 transition-transform hover:-translate-y-1">
                Explore Services <span className="rounded-full bg-brand-white p-1 text-brand-red transition-transform group-hover:translate-x-1"><ArrowRight className="h-5 w-5" /></span>
              </button>
              <button type="button" onClick={() => go('ecosystem')} className="flex items-center gap-4 rounded-full border border-brand-white/50 py-3 pl-7 pr-4 text-brand-white transition-colors hover:bg-brand-white/10">
                Learn More <span className="rounded-full border-2 border-brand-white p-1"><Play className="h-4 w-4" /></span>
              </button>
            </div>
          </div>

          <div className="rise" style={{ animationDelay: '.4s' }}>
            <img src="/hero/phone.png" alt="" className="float hidden w-full lg:block" />
            <div className="relative grid gap-4 rounded-3xl border border-brand-white/20 bg-brand-white/10 p-5 backdrop-blur-xl sm:grid-cols-2 sm:p-8">
              {tiles.map(([Icon, label, id]) => (
                <button key={label} type="button" onClick={() => show(id)} className="group flex items-center gap-4 rounded-2xl border border-brand-white/20 bg-brand-black/40 p-5 text-brand-white transition-all hover:-translate-y-1 hover:border-brand-red hover:shadow-lg hover:shadow-brand-red/40">
                  <Icon className="h-9 w-9 text-brand-red transition-transform group-hover:scale-125" />
                  <span className="text-sm font-bold uppercase">{label}</span>
                  <ChevronRight className="ml-auto h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          </div>
        </div>
        <p className="relative mx-auto mt-14 max-w-7xl px-4 text-xs font-bold uppercase tracking-[0.3em] text-brand-gray-400 lg:px-8">Connect • Grow • Prosper</p>
      </section>

      {/* Search and filters */}
      <section id="directory" className="scroll-mt-24 border-b border-brand-gray-200 bg-brand-gray-50 px-4 py-12">
        <div className="relative mx-auto max-w-3xl">
          <Search className="absolute left-5 top-1/2 h-6 w-6 -translate-y-1/2 text-brand-gray-400" />
          <input type="search" aria-label="Search services" placeholder="Search services..." value={term} onChange={(e) => setTerm(e.target.value)} className="w-full rounded-full border-2 border-brand-gray-200 py-4 pl-14 pr-6 text-lg text-brand-black shadow-sm outline-none focus:border-brand-red" />
        </div>
        <p aria-live="polite" className="my-4 text-center text-brand-gray-600">{count} services found</p>
        <div className="flex flex-wrap justify-center gap-3">
          {['all', ...categories.map((c) => c.id)].map((id) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)} className={`rounded-full border px-6 py-2 text-sm font-bold uppercase transition-all ${filter === id ? 'scale-105 border-brand-red bg-brand-red text-brand-white shadow-md' : 'border-brand-gray-200 bg-brand-white text-brand-gray-600 hover:border-brand-black'}`}>
              {id}
            </button>
          ))}
        </div>
      </section>

      {/* Featured */}
      {!query && filter === 'all' && (
        <section className="mx-auto max-w-7xl px-4 py-20">
          <h2 className="mb-12 text-center text-3xl font-extrabold uppercase text-brand-black md:text-4xl">Featured Services</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map(([id, title], i) => {
              const category = categories.find((c) => c.id === id)!;
              const [Icon, , text] = category.services.find((s) => s[1] === title)!;
              return (
                <Reveal key={title} delay={(i % 3) * 120}>
                  <button type="button" onClick={() => show(id)} className="group h-full w-full rounded-2xl border border-brand-gray-200 p-6 text-left transition-all hover:-translate-y-2 hover:border-brand-red hover:shadow-xl">
                    <span className="mb-5 block w-fit rounded-xl bg-brand-red/10 p-4 transition-transform group-hover:rotate-12"><Icon className="h-7 w-7 text-brand-red" /></span>
                    <span className="block text-xs font-bold uppercase text-brand-gray-400">{category.name}</span>
                    <span className="mt-1 block text-xl font-extrabold uppercase text-brand-black">{title}</span>
                    <span className="mt-2 block text-brand-gray-600">{text}</span>
                    <span className="mt-5 flex items-center gap-2 text-sm font-bold uppercase text-brand-red">Explore <ArrowRight className="h-4 w-4" /></span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* Directory */}
      <section className="bg-brand-gray-50 px-4 py-20">
        <div className="mx-auto max-w-5xl space-y-5">
          <h2 className="mb-10 text-center text-3xl font-extrabold uppercase text-brand-black md:text-4xl">Service Directory</h2>
          {results.map((c) => {
            const expanded = query !== '' || filter !== 'all' || open === c.id;
            return (
              <div key={c.id} id={`cat-${c.id}`} className="scroll-mt-28 overflow-hidden rounded-2xl border border-brand-gray-200 bg-brand-white shadow-sm">
                <button type="button" aria-expanded={expanded} onClick={() => setOpen(open === c.id ? null : c.id)} className="flex w-full items-center gap-4 p-5 text-left hover:bg-brand-gray-50">
                  <c.Icon className="h-9 w-9 shrink-0 text-brand-red" />
                  <span className="flex-1">
                    <span className="block text-lg font-extrabold uppercase text-brand-black md:text-2xl">{c.name}</span>
                    <span className="text-sm font-bold text-brand-red">{c.services.length} services</span>
                  </span>
                  <ChevronDown className={`h-6 w-6 text-brand-black transition-transform ${expanded ? 'rotate-180' : ''}`} />
                </button>
                {expanded && (
                  <div className="grid gap-4 border-t border-brand-gray-200 p-5 md:grid-cols-2">
                    {c.services.map(([Icon, name, text], i) => (
                      <Link key={name} to="/contact" className="rise group flex gap-4 rounded-xl border border-brand-gray-200 p-4 transition-colors hover:border-brand-red" style={{ animationDelay: `${i * 50}ms` }}>
                        <Icon className="h-7 w-7 shrink-0 text-brand-black transition-colors group-hover:text-brand-red" />
                        <span>
                          <span className="block font-bold uppercase text-brand-black">{name}</span>
                          <span className="text-sm text-brand-gray-600">{text}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          {results.length === 0 && <p className="py-12 text-center text-brand-gray-600">No services found. Try another search or filter.</p>}
        </div>
      </section>

      {/* Ecosystem */}
      <section id="ecosystem" className="scroll-mt-24 px-4 py-20 text-center">
        <h2 className="text-3xl font-extrabold uppercase text-brand-black md:text-4xl">The eLocal Store Ecosystem</h2>
        <div className="mx-auto my-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border-4 border-brand-red bg-brand-black text-brand-white shadow-xl shadow-brand-red/30">
          <Network className="mb-2 h-10 w-10 animate-pulse text-brand-red" />
          <span className="text-sm font-extrabold uppercase">eLocal Store</span>
        </div>
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-5 md:grid-cols-3">
          {tiles.map(([Icon, label], i) => (
            <div key={label} className="float rounded-2xl border border-brand-gray-200 bg-brand-gray-50 p-6" style={{ animationDelay: `${i * -1}s` }}>
              <Icon className="mx-auto mb-3 h-8 w-8 text-brand-red" />
              <p className="text-sm font-bold uppercase text-brand-black">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-brand-black px-4 py-20 text-center text-brand-white">
        <h2 className="text-3xl font-extrabold uppercase text-brand-white md:text-5xl">Ready to Explore Our Services?</h2>
        <p className="mx-auto my-8 max-w-2xl text-lg text-brand-gray-300">Discover the full potential of the services available through the eLocal Store network. Partner with us today.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/apply" className="rounded-full bg-brand-red px-9 py-4 font-bold uppercase text-brand-white transition-transform hover:scale-105">Become a Franchise Partner</Link>
          <Link to="/franchise-models" className="rounded-full border-2 border-brand-white px-9 py-4 font-bold uppercase text-brand-white hover:bg-brand-white hover:text-brand-black">View Franchise Models</Link>
        </div>
      </section>
    </div>
  );
}
