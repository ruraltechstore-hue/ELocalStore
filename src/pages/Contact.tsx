import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type MouseEvent, type ReactNode } from 'react';
import { ArrowRight, ArrowUp, CheckCircle, Globe, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { CONTACT_INFO } from '../config/constants';
 
const sections = [
  { id: 'connect', label: 'Contact Info' },
  { id: 'message', label: 'Send Message' },
  { id: 'faq', label: 'FAQ' },
];
 
const faqs = [
  ['How long does the application process take?', 'Once you submit your application and preferred pincode, our team will review it within 24-48 hours. If approved, the onboarding process typically takes 1-2 weeks.'],
  ['Do I need prior experience?', 'While prior business experience is helpful, it is not strictly required. We provide full training on our digital dashboard and operational procedures.'],
  ['What documents are required for onboarding?', 'You will need a valid ID proof, address proof, and basic business registration documents. Our team will guide you through the exact list after approval.'],
  ['Is there a minimum investment required?', 'Franchise models have varying investment tiers. Share your details through the form above and our team will send you the detailed investment structure.'],
];
 
const contacts = [
  { Icon: Phone, title: 'Call Us', value: `+91 ${CONTACT_INFO.phone}`, href: `tel:+91${CONTACT_INFO.phone}` },
  { Icon: Mail, title: 'Email Us', value: CONTACT_INFO.email, href: `mailto:${CONTACT_INFO.email}` },
  { Icon: Globe, title: 'Website', value: CONTACT_INFO.website, href: `https://${CONTACT_INFO.website}` },
];
 
const orbit = [
  ...contacts,
  { Icon: MessageCircle, title: 'WhatsApp', value: '', href: `https://wa.me/91${CONTACT_INFO.phone}` },
];
 
const css = `
@keyframes rise { from { opacity: 0; transform: translateY(28px); } }
@keyframes spin-ring { to { transform: rotate(360deg); } }
@keyframes float { 50% { transform: translateY(-10px); } }
.rise { animation: rise .8s ease-out both; }
.orbit { animation: spin-ring 24s linear infinite; }
.counter { animation: spin-ring 24s linear infinite reverse; }
.hub:hover .orbit, .hub:hover .counter { animation-play-state: paused; }
.float { animation: float 5s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .rise, .orbit, .counter, .float { animation: none; } }
`;
 
const empty = { fullName: '', mobile: '', email: '', subject: '', message: '' };
type Form = typeof empty;
 
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
 
function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setSeen(true); });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`transition-all duration-700 ${seen ? 'opacity-100' : 'opacity-0 translate-y-8'}`}>
      {children}
    </div>
  );
}
 
export default function Contact() {
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Form>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [active, setActive] = useState('connect');
  const [openFaq, setOpenFaq] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [glow, setGlow] = useState({ x: 70, y: 40 });
 
  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 600);
      const current = [...sections].reverse().find(({ id }) => {
        const el = document.getElementById(id);
        return el !== null && el.getBoundingClientRect().top < window.innerHeight / 2;
      });
      setActive(current?.id ?? 'connect');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
 
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setGlow({ x: ((e.clientX - box.left) / box.width) * 100, y: ((e.clientY - box.top) / box.height) * 100 });
  };
 
  const change = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };
 
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found: Partial<Form> = {};
    if (!form.fullName.trim()) found.fullName = 'Please enter your full name';
    if (!/^[6-9]\d{9}$/.test(form.mobile)) found.mobile = 'Enter a valid 10-digit mobile number';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) found.email = 'Enter a valid email address';
    if (!form.subject) found.subject = 'Please select a subject';
    if (form.message.trim().length < 10) found.message = 'Message must be at least 10 characters';
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setStatus('sending');
    // TODO: this only simulates sending. Connect it to your backend before going live.
    setTimeout(() => {
      setStatus('sent');
      setForm(empty);
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };
 
  const field = (name: keyof Form) => ({
    name,
    id: name,
    value: form[name],
    onChange: change,
    className: `mt-2 w-full rounded-lg border-2 bg-brand-white px-4 py-3 text-brand-black outline-none focus:border-brand-red ${errors[name] ? 'border-brand-red' : 'border-brand-gray-200'}`,
  });
  const label = 'block text-sm font-bold uppercase text-brand-gray-600';
  const error = (name: keyof Form) => errors[name] && <span role="alert" className="mt-1 block text-xs normal-case text-brand-red">{errors[name]}</span>;
 
  return (
    <div className="min-h-screen bg-brand-white">
      <style>{css}</style>
 
      {/* Hero */}
      <section onMouseMove={onMove} className="relative flex items-center overflow-hidden bg-brand-black text-brand-white pt-28 pb-16 lg:h-[100svh] lg:min-h-[640px] lg:pt-16 lg:pb-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_45%,#e5000f_0%,#6b0008_28%,#120002_62%)]" />
        <div className="pointer-events-none absolute h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red/30 blur-3xl transition-all duration-300" style={{ left: `${glow.x}%`, top: `${glow.y}%` }} />
 
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="rise inline-flex items-center gap-3 rounded-full border border-brand-white/20 px-5 py-2 text-sm font-bold uppercase">
              <span className="h-3 w-3 animate-pulse rounded-full bg-brand-red" /> Get in Touch
            </p>
            <h1 className="rise mt-5 text-5xl sm:text-7xl lg:text-[min(7vw,14vh)] font-extrabold uppercase leading-none text-brand-white" style={{ animationDelay: '.1s' }}>
              Let’s <span className="block text-brand-red">Connect</span>
            </h1>
            <p className="rise mt-5 max-w-xl text-lg text-brand-gray-300" style={{ animationDelay: '.2s' }}>
              Have questions about eLocal Store or the franchise opportunity? We’re here to help you start your journey.
            </p>
            <div className="rise mt-7 flex flex-wrap gap-4" style={{ animationDelay: '.3s' }}>
              <button type="button" onClick={() => go('message')} className="group flex items-center gap-3 rounded-full bg-brand-red px-7 py-3 font-bold uppercase text-brand-white shadow-lg shadow-brand-red/40 transition-transform hover:-translate-y-1">
                Send a message <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <a href={`tel:+91${CONTACT_INFO.phone}`} className="flex items-center gap-3 rounded-full border border-brand-white/50 px-7 py-3 font-bold uppercase text-brand-white hover:bg-brand-white/10">
                <Phone className="h-4 w-4" /> Call now
              </a>
            </div>
          </div>
 
          {/* Connection hub: icons orbit, and pause on hover */}
          <div className="hub relative mx-auto hidden h-[min(60vh,420px)] w-[min(60vh,420px)] lg:block">
            <span className="absolute inset-0 rounded-full border border-dashed border-brand-white/30" />
            <span className="absolute inset-[22%] rounded-full border border-brand-red/60" />
            <span className="absolute inset-[34%] animate-ping rounded-full bg-brand-red/30" />
            <span className="absolute inset-[34%] flex items-center justify-center rounded-full bg-brand-red shadow-2xl shadow-brand-red">
              <MessageCircle className="h-1/2 w-1/2" />
            </span>
            <div className="orbit absolute inset-0">
              {orbit.map(({ Icon, title, href }, i) => (
                <div key={title} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${50 + 50 * Math.cos((i * Math.PI) / 2)}%`, top: `${50 + 50 * Math.sin((i * Math.PI) / 2)}%` }}>
                  <a href={href} aria-label={title} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="counter flex h-16 w-16 items-center justify-center rounded-2xl border border-brand-white/30 bg-brand-black/70 text-brand-white backdrop-blur hover:bg-brand-red">
                    <Icon className="h-7 w-7" />
                  </a>
                </div>
              ))}
            </div>
            <p className="float absolute -left-6 top-[8%] rounded-2xl rounded-bl-none bg-brand-white px-4 py-2 text-sm font-bold text-brand-black">How can we help?</p>
          </div>
        </div>
      </section>
 
      {/* Section nav */}
      <nav aria-label="On this page" className="sticky top-16 z-30 border-b border-brand-gray-200 bg-brand-white/95 backdrop-blur">
        <div className="flex justify-center gap-2 px-4 py-3">
          {sections.map((s) => (
            <button key={s.id} type="button" onClick={() => go(s.id)} className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold uppercase transition-all ${active === s.id ? 'bg-brand-red text-brand-white shadow-lg' : 'text-brand-gray-600 hover:text-brand-red'}`}>
              {s.label}
            </button>
          ))}
        </div>
      </nav>
 
      {/* Contact cards and form */}
      <section id="connect" className="scroll-mt-36 px-4 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-3">
          <div className="space-y-5">
            {contacts.map(({ Icon, title, value, href }, i) => (
              <Reveal key={title} delay={i * 120}>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="group block rounded-2xl border border-brand-gray-200 bg-brand-gray-50 p-7 text-center transition-all hover:-translate-y-2 hover:border-brand-red hover:shadow-2xl">
                  <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-white text-brand-red shadow-sm transition-all group-hover:rotate-12 group-hover:bg-brand-red group-hover:text-brand-white">
                    <Icon className="h-7 w-7" />
                  </span>
                  <span className="block text-xl font-extrabold uppercase text-brand-black">{title}</span>
                  <span className="mt-1 block break-all font-bold text-brand-gray-600">{value}</span>
                </a>
              </Reveal>
            ))}
          </div>
 
          <div id="message" className="scroll-mt-36 lg:col-span-2">
            <div className="rounded-2xl border-2 border-brand-gray-200 p-6 shadow-xl md:p-10">
              <h2 className="text-3xl font-extrabold uppercase text-brand-black">Send a Message</h2>
              <p className="mb-8 mt-2 text-brand-gray-600">We typically respond within 24 hours.</p>
              {status === 'sent' ? (
                <div role="status" className="py-10 text-center">
                  <CheckCircle className="mx-auto mb-4 h-16 w-16 animate-bounce text-green-500" />
                  <h3 className="text-2xl font-bold uppercase text-brand-black">Thank you!</h3>
                  <p className="text-brand-gray-600">Your message has been received. Our team will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="grid gap-5 md:grid-cols-2">
                  <label className={label}>Full name *<input type="text" placeholder="John Doe" {...field('fullName')} />{error('fullName')}</label>
                  <label className={label}>Mobile number *<input type="tel" placeholder="10-digit number" {...field('mobile')} />{error('mobile')}</label>
                  <label className={label}>Email address<input type="email" placeholder="john@example.com" {...field('email')} />{error('email')}</label>
                  <label className={label}>Subject *
                    <select {...field('subject')}>
                      <option value="">Select a Subject</option>
                      <option>Franchise Inquiry</option>
                      <option>General Inquiry</option>
                      <option>Support</option>
                    </select>
                    {error('subject')}
                  </label>
                  <label className={`${label} md:col-span-2`}>Message *<textarea rows={5} placeholder="How can we help you?" {...field('message')} />{error('message')}</label>
                  <button type="submit" disabled={status === 'sending'} className="flex items-center justify-center gap-2 rounded-full bg-brand-red px-8 py-4 font-bold uppercase text-brand-white transition-colors hover:bg-brand-black disabled:opacity-50 md:justify-self-start">
                    <Send className={`h-5 w-5 ${status === 'sending' ? 'animate-bounce' : ''}`} /> {status === 'sending' ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
 
      {/* FAQ */}
      <section id="faq" className="scroll-mt-32 bg-brand-gray-50 px-4 py-20">
        <div className="mx-auto max-w-4xl space-y-4">
          <h2 className="mb-10 text-center text-3xl font-extrabold uppercase text-brand-black">Frequently Asked Questions</h2>
          {faqs.map(([q, a], i) => (
            <Reveal key={q} delay={i * 80}>
              <div className="overflow-hidden rounded-2xl border border-brand-gray-200 bg-brand-white hover:border-brand-red">
                <button type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold uppercase text-brand-black">
                  {q}
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-red text-xl text-brand-white transition-transform ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`transition-all duration-300 ${openFaq === i ? 'max-h-60 opacity-100' : 'invisible max-h-0 opacity-0'}`}>
                  <p className="px-5 pb-5 text-brand-gray-600">{a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
 
      {showTop && (
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" className="fixed bottom-28 right-8 z-40 rounded-full bg-brand-black p-3 text-brand-white shadow-lg hover:bg-brand-red">
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
 