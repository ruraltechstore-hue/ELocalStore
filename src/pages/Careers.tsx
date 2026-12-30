import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent, type MouseEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, CheckCircle, ChevronRight, GraduationCap, Languages, Send, Target, Upload, Users } from 'lucide-react';
 
const roles = [
  {
    title: 'Business Development Associate',
    short: 'Associate',
    experience: '0-2 years',
    overview: 'We are looking for an energetic Business Development Associate to drive our franchise expansion, focusing on generating leads, onboarding new partners, and supporting existing operations within designated territories.',
    responsibilities: [
      'Identify and reach out to potential franchise partners in target markets.',
      'Conduct initial meetings and presentations to explain our business model.',
      'Assist in the onboarding process for new franchise partners.',
      'Build and maintain strong local networks to generate leads.',
      'Support regional sales targets and organizational expansion goals.',
    ],
    skills: [
      'Strong communication, interpersonal, and negotiation skills.',
      'Proactive, self-motivated, and target-driven mindset.',
      'Good relationship-building capabilities.',
      'Basic understanding of sales processes and local market dynamics.',
    ],
    qualifications: "Bachelor's degree in Business, Marketing, or a related field. 0-2 years of relevant experience in sales or business development.",
    languages: 'Proficiency in English and the regional language of the target territory.',
  },
  {
    title: 'Business Development Executive',
    short: 'Executive',
    experience: '3-5 years',
    overview: 'The Business Development Executive will lead regional franchise growth, strategize sales initiatives, manage associate teams, and ensure the successful execution of our aggressive expansion plans.',
    responsibilities: [
      'Formulate and implement effective business development strategies.',
      'Oversee the end-to-end franchise partner acquisition process.',
      'Manage, mentor, and guide Business Development Associates to achieve targets.',
      'Analyze market trends, competitor activities, and identify new growth opportunities.',
      'Maintain strong, long-term relationships with key franchise partners.',
    ],
    skills: [
      'Proven leadership and strategic planning skills.',
      'Excellent presentation and high-level communication abilities.',
      'Strong analytical, problem-solving, and decision-making skills.',
      'Highly target-oriented and capable of working in a fast-paced environment.',
    ],
    qualifications: "Bachelor's or Master's degree in Business Administration or a related field. 3-5 years of proven experience in business development, sales, or franchise management.",
    languages: 'Proficiency in English and regional languages; knowing additional regional languages is a strong advantage.',
  },
];
 
const sections = [
  { id: 'why', label: 'Why us' },
  { id: 'roles', label: 'Open roles' },
  { id: 'apply', label: 'Apply' },
];
 
const highlights = [
  { value: '65+', label: 'Services on one platform' },
  { value: '0%', label: 'Royalty franchise model' },
  { value: String(roles.length), label: 'Open positions' },
];
 
const inputClass = 'w-full px-4 py-3 bg-brand-white border border-brand-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-brand-red outline-none transition';
 
function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
 
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
 
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 motion-reduce:transition-none ${shown ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 motion-reduce:opacity-100'}`}
    >
      {children}
    </div>
  );
}
 
const heroCss = `
@keyframes rise { from { opacity: 0; transform: translateY(28px); } }
@keyframes float { 50% { transform: translateY(-14px); } }
@keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes spark { from { opacity: 1; } to { transform: translateY(-80vh); opacity: 0; } }
.rise { animation: rise .8s ease-out both; }
.float { animation: float 6s ease-in-out infinite; }
.draw { stroke-dasharray: 1; animation: draw 2.5s ease-out both; }
.spark { animation: spark linear infinite; }
@media (prefers-reduced-motion: reduce) { .rise, .float, .draw { animation: none; } .spark, .traveller { display: none; } }
`;
 
const words = ['Build', 'Grow', 'Lead'];
 
function RotatingWord() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % words.length), 2200);
    return () => clearInterval(timer);
  }, []);
  return <span key={index} className="rise inline-block">{words[index]}</span>;
}
 
export default function Careers() {
  const [activeRole, setActiveRole] = useState(0);
  const [activeSection, setActiveSection] = useState('why');
  const [progress, setProgress] = useState(0);
  const [glow, setGlow] = useState({ x: 50, y: 40 });
  const [formData, setFormData] = useState({ name: '', mobile: '', role: roles[0].title });
  const [resume, setResume] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const role = roles[activeRole];
 
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      const current = [...sections].reverse().find(({ id }) => {
        const el = document.getElementById(id);
        return el !== null && el.getBoundingClientRect().top < window.innerHeight / 2;
      });
      setActiveSection(current?.id ?? 'why');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
 
  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
 
  const applyFor = (title: string) => {
    setFormData((data) => ({ ...data, role: title }));
    goTo('apply');
  };
 
  const moveGlow = (e: MouseEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setGlow({ x: ((e.clientX - box.left) / box.width) * 100, y: ((e.clientY - box.top) / box.height) * 100 });
  };
 
  const pickFile = (file?: File) => {
    if (!file) return;
    if (!/\.(pdf|doc|docx)$/i.test(file.name) || file.size > 5 * 1024 * 1024) {
      setResume(null);
      setFileError('Choose a PDF or DOC file of 5MB or less.');
      return;
    }
    setResume(file);
    setFileError('');
  };
 
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    pickFile(e.target.files?.[0]);
    e.target.value = '';
  };
 
  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setDragging(false);
    pickFile(e.dataTransfer.files[0]);
  };
 
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!resume) {
      setFileError('Add your resume before submitting.');
      return;
    }
    setLoading(true);
    // TODO: this only simulates sending. Connect it to your backend before going live.
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };
 
  return (
    <div className="min-h-screen bg-brand-white">
      {/* Scroll progress */}
      <div className="fixed top-0 left-0 h-1 bg-brand-red z-[60]" style={{ width: `${progress}%` }} />
 
      {/* Hero */}
      <section onMouseMove={moveGlow} className="relative flex items-center overflow-hidden bg-brand-black text-brand-white pt-28 pb-16 lg:h-[100svh] lg:min-h-[640px] lg:pt-16 lg:pb-0">
        <style>{heroCss}</style>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_40%,#e5000f_0%,#6b0008_30%,#120002_65%)]" />
        <div className="pointer-events-none absolute h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red/30 blur-3xl transition-all duration-300" style={{ left: `${glow.x}%`, top: `${glow.y}%` }} />
 
        {/* Rising sparks */}
        {Array.from({ length: 18 }, (_, i) => (
          <span key={i} aria-hidden="true" className="spark absolute bottom-0 h-1.5 w-1.5 rounded-full bg-brand-red" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 9) * -1}s`, animationDuration: `${6 + (i % 5)}s` }} />
        ))}
 
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <nav aria-label="Breadcrumb" className="rise flex items-center gap-2 text-sm text-brand-gray-300 mb-6">
              <Link to="/" className="hover:text-brand-red">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <span aria-current="page">Careers</span>
            </nav>
            <h1 className="rise text-4xl sm:text-6xl lg:text-[min(5vw,10vh)] font-extrabold uppercase leading-none text-brand-white" style={{ animationDelay: '.1s' }}>
              <RotatingWord /> your career with <span className="block text-brand-red">eLocal Store</span>
            </h1>
            <p className="rise mt-5 max-w-xl text-lg text-brand-gray-300" style={{ animationDelay: '.2s' }}>
              We are on a mission to revolutionize local service delivery across India. Join a fast-growing network empowering entrepreneurs.
            </p>
            <div className="rise mt-7 flex flex-wrap gap-4" style={{ animationDelay: '.3s' }}>
              <button type="button" onClick={() => goTo('roles')} className="group inline-flex items-center gap-3 rounded-full bg-brand-red px-7 py-3 font-bold uppercase text-brand-white shadow-lg shadow-brand-red/40 transition-transform hover:-translate-y-1">
                See open roles <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button type="button" onClick={() => goTo('apply')} className="inline-flex items-center gap-3 rounded-full border border-brand-white/50 px-7 py-3 font-bold uppercase text-brand-white transition-colors hover:bg-brand-white/10">
                Apply now <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
 
          {/* Career path: the line draws itself, the role cards float */}
          <div className="relative hidden h-[min(60vh,460px)] lg:block">
            <svg aria-hidden="true" viewBox="0 0 500 400" preserveAspectRatio="none" fill="none" className="absolute inset-0 h-full w-full">
              <path d="M10 380 C140 380 90 270 210 260 S300 120 490 40" stroke="#ff3b47" strokeOpacity=".25" strokeWidth="14" />
              <path d="M10 380 C140 380 90 270 210 260 S300 120 490 40" stroke="#ff3b47" strokeWidth="3" pathLength="1" className="draw" />
              <circle r="7" fill="#fff" className="traveller"><animateMotion dur="4s" repeatCount="indefinite" path="M10 380 C140 380 90 270 210 260 S300 120 490 40" /></circle>
            </svg>
            {roles.map((item, i) => (
              <button
                key={item.title}
                type="button"
                onClick={() => { setActiveRole(i); goTo('roles'); }}
                className={`float absolute w-60 rounded-2xl border border-brand-white/20 bg-brand-black/60 p-4 text-left text-brand-white backdrop-blur-xl transition-colors hover:border-brand-red ${i === 0 ? 'bottom-[8%] left-[38%]' : 'top-[6%] left-[18%]'}`}
                style={{ animationDelay: `${i * -3}s` }}
              >
                <Briefcase className="mb-2 h-7 w-7 text-brand-red" />
                <span className="block font-extrabold uppercase">{item.short}</span>
                <span className="text-sm text-brand-gray-300">{item.experience} experience</span>
              </button>
            ))}
          </div>
        </div>
      </section>
 
      {/* Sticky section navigation: top-16 matches the 64px navbar */}
      <nav aria-label="On this page" className="sticky top-16 z-30 bg-brand-white/90 backdrop-blur border-b border-brand-gray-200">
        <div className="flex justify-center gap-2 px-4 py-3">
          {sections.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => goTo(id)}
              aria-current={activeSection === id ? 'true' : undefined}
              className={`rounded-full px-5 py-2 text-sm font-bold uppercase transition-all ${activeSection === id ? 'bg-brand-black text-brand-white scale-105' : 'text-brand-gray-600 hover:text-brand-red'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </nav>
 
      {/* Highlights */}
      <section id="why" className="scroll-mt-40 py-20">
        <div className="max-w-6xl mx-auto px-4 grid gap-6 md:grid-cols-3">
          {highlights.map((item, i) => (
            <Reveal key={item.label} delay={i * 120}>
              <div className="rounded-2xl border border-brand-gray-200 p-8 hover:-translate-y-2 hover:border-brand-red hover:shadow-xl transition-all">
                <p className="text-6xl font-extrabold text-brand-red">{item.value}</p>
                <p className="mt-2 font-bold text-brand-black">{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
 
      {/* Roles */}
      <section id="roles" className="scroll-mt-40 py-20 bg-brand-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase text-brand-black mb-10">Find your role</h2>
          <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
            <div className="flex flex-col gap-4">
              {roles.map((item, i) => (
                <button
                  key={item.title}
                  type="button"
                  aria-pressed={activeRole === i}
                  onClick={() => setActiveRole(i)}
                  className={`text-left rounded-xl border-l-4 p-5 transition-all ${activeRole === i ? 'border-brand-red bg-brand-black text-brand-white shadow-lg lg:translate-x-2' : 'border-brand-gray-300 bg-brand-white text-brand-black hover:border-brand-red'}`}
                >
                  <Briefcase className="w-6 h-6 text-brand-red mb-3" />
                  <span className="block font-extrabold uppercase">{item.short}</span>
                  <span className="text-sm opacity-70">{item.experience} experience</span>
                </button>
              ))}
            </div>
 
            <Reveal>
              <article className="rounded-2xl bg-brand-white border border-brand-gray-200 p-6 md:p-10 shadow-sm">
                <h3 className="text-2xl md:text-3xl font-extrabold uppercase text-brand-black">{role.title}</h3>
                <p className="mt-4 text-brand-gray-600 leading-relaxed">{role.overview}</p>
 
                <div className="mt-8 grid gap-8 md:grid-cols-2">
                  {[
                    { heading: 'Responsibilities', Icon: Target, items: role.responsibilities },
                    { heading: 'Required skills', Icon: Users, items: role.skills },
                  ].map(({ heading, Icon, items }) => (
                    <div key={heading}>
                      <h4 className="flex items-center gap-3 font-bold uppercase text-brand-black mb-4">
                        <Icon className="w-5 h-5 text-brand-red" /> {heading}
                      </h4>
                      <ul className="space-y-3">
                        {items.map((text) => (
                          <li key={text} className="flex gap-2 text-sm text-brand-gray-600">
                            <ChevronRight className="w-4 h-4 mt-0.5 shrink-0 text-brand-red" />
                            {text}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
 
                <div className="mt-8 space-y-4 rounded-xl bg-brand-gray-50 p-5 text-sm text-brand-gray-600">
                  <p className="flex gap-3"><GraduationCap className="w-5 h-5 shrink-0 text-brand-red" />{role.qualifications}</p>
                  <p className="flex gap-3"><Languages className="w-5 h-5 shrink-0 text-brand-red" />{role.languages}</p>
                </div>
 
                <button type="button" onClick={() => applyFor(role.title)} className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-red px-7 py-3 font-bold uppercase text-brand-white hover:bg-brand-black transition-colors">
                  Apply for this role <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
 
      {/* Application form */}
      <section id="apply" className="scroll-mt-40 py-20">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase text-center text-brand-black">Apply now</h2>
          <p className="mt-3 mb-10 text-center text-brand-gray-600">Choose a role, add your details and attach your resume.</p>
 
          {submitted ? (
            <div role="status" className="rounded-2xl border border-brand-gray-200 bg-brand-gray-50 p-10 text-center">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold uppercase text-brand-black">Application received</h3>
              <p className="mt-2 text-brand-gray-600">Thank you, {formData.name}. Our team will review your profile for {formData.role}.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-brand-gray-200 bg-brand-gray-50 p-6 md:p-8 shadow-sm">
              <label className="block text-sm font-bold uppercase text-brand-black">
                Role
                <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className={`${inputClass} mt-2`}>
                  {roles.map((item) => <option key={item.title}>{item.title}</option>)}
                </select>
              </label>
              <label className="block text-sm font-bold uppercase text-brand-black">
                Full name *
                <input type="text" required autoComplete="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={`${inputClass} mt-2`} placeholder="Enter your full name" />
              </label>
              <label className="block text-sm font-bold uppercase text-brand-black">
                Mobile number *
                <input type="tel" required pattern="[0-9]{10}" inputMode="numeric" autoComplete="tel-national" value={formData.mobile} onChange={(e) => setFormData({ ...formData, mobile: e.target.value })} className={`${inputClass} mt-2`} placeholder="10-digit mobile number" />
              </label>
 
              <label
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                className={`block cursor-pointer rounded-xl border-2 border-dashed p-8 text-center transition-all focus-within:ring-2 focus-within:ring-brand-red ${dragging ? 'border-brand-red bg-brand-red/10 scale-105' : 'border-brand-gray-300 bg-brand-white hover:border-brand-red'}`}
              >
                <Upload className="mx-auto mb-3 h-10 w-10 text-brand-red" />
                <span className="block font-bold text-brand-black break-all">{resume ? resume.name : 'Drop your resume here or click to browse *'}</span>
                <span className="text-xs text-brand-gray-500">PDF or DOC, up to 5MB</span>
                <input type="file" accept=".pdf,.doc,.docx" className="sr-only" onChange={handleFileChange} />
              </label>
              {fileError && <p role="alert" className="text-sm font-bold text-brand-red">{fileError}</p>}
 
              <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red py-4 font-bold uppercase tracking-wide text-brand-white hover:bg-brand-black transition-colors disabled:opacity-70">
                {loading ? (
                  <><span className="h-5 w-5 animate-spin rounded-full border-2 border-brand-white border-t-transparent" /> Submitting...</>
                ) : (
                  <>Submit application <Send className="w-5 h-5" /></>
                )}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
 