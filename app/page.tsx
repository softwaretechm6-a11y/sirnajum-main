"use client";

import React, { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";


const fontVars = {
  "--font-display": "Georgia, 'Times New Roman', serif",
  "--font-body": "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif",
} as React.CSSProperties;

/* ───────────────── Data ───────────────── */
// hani

const courses = [
  { mark: "MC", level: "Medical entry", group: "Entry Tests", title: "MCAT Preparation", description: "Complete MCAT preparation with practice tests, chapter-wise MCQs and mock exams.", grad: "from-[#F5B027] to-[#E8920C]", text: "text-[#B77A00]", tint: "bg-[#FFF6E0]", glow: "hover:shadow-[0_30px_60px_-20px_rgba(232,146,12,0.45)]" },
  { mark: "9", level: "Matric", group: "School", title: "9th Class", description: "Prepare for board examinations with notes, solved exercises and online tests.", grad: "from-[#4F7CFF] to-[#1F44D1]", text: "text-[#1F44D1]", tint: "bg-[#EEF2FF]", glow: "hover:shadow-[0_30px_60px_-20px_rgba(31,68,209,0.45)]" },
  { mark: "10", level: "Matric", group: "School", title: "10th Class", description: "Improve your concepts with chapter-wise tests, past papers and MCQs.", grad: "from-[#A78BFA] to-[#6D3FE0]", text: "text-[#6D3FE0]", tint: "bg-[#F3EEFF]", glow: "hover:shadow-[0_30px_60px_-20px_rgba(109,63,224,0.45)]" },
  { mark: "I", level: "Intermediate", group: "Intermediate", title: "1st Year", description: "Complete preparation for intermediate Part-I examinations.", grad: "from-[#2DD4BF] to-[#0F9D8A]", text: "text-[#0F9D8A]", tint: "bg-[#E6FAF6]", glow: "hover:shadow-[0_30px_60px_-20px_rgba(15,157,138,0.45)]" },
  { mark: "II", level: "Intermediate", group: "Intermediate", title: "2nd Year", description: "Prepare for intermediate Part-II exams with important questions and tests.", grad: "from-[#FB923C] to-[#E5601A]", text: "text-[#E5601A]", tint: "bg-[#FFF1E6]", glow: "hover:shadow-[0_30px_60px_-20px_rgba(229,96,26,0.45)]" },
  { mark: "ET", level: "Admissions", group: "Entry Tests", title: "Entry Test Preparation", description: "Practice important questions and improve your exam performance.", grad: "from-[#FB7185] to-[#E11D48]", text: "text-[#E11D48]", tint: "bg-[#FFEDF0]", glow: "hover:shadow-[0_30px_60px_-20px_rgba(225,29,72,0.45)]" },
];

const filters = ["All", "School", "Intermediate", "Entry Tests"];

const quiz = [
  { subject: "Chemistry", q: "Which functional group is present in all carboxylic acids?", options: ["Hydroxyl (–OH)", "Carboxyl (–COOH)", "Aldehyde (–CHO)", "Carbonyl (>C=O)"], answer: 1, why: "A carboxylic acid is defined by the –COOH group: a carbonyl and a hydroxyl on the same carbon." },
  { subject: "Biology", q: "Which organelle is known as the powerhouse of the cell?", options: ["Ribosome", "Golgi body", "Mitochondrion", "Lysosome"], answer: 2, why: "Mitochondria produce most of the cell's ATP through aerobic respiration." },
  { subject: "Physics", q: "What is the SI unit of force?", options: ["Joule", "Newton", "Pascal", "Watt"], answer: 1, why: "One newton is the force that gives a 1 kg mass an acceleration of 1 m/s²." },
  { subject: "Mathematics", q: "What is the derivative of x² with respect to x?", options: ["x", "x²", "2x", "2"], answer: 2, why: "Power rule: d/dx of xⁿ is n·xⁿ⁻¹, so d/dx of x² is 2x." },
];

const steps = [
  ["Choose your class", "Pick MCAT, 9th, 10th, 1st Year, 2nd Year or an entry test."],
  ["Practice MCQs", "Work through chapter-wise and subject-wise questions."],
  ["Take a mock test", "Attempt a timed exam that mirrors the real paper."],
  ["Review and improve", "Study your mistakes and go again with confidence."],
];

const faqs = [
  ["Which classes can I prepare for?", "MCAT, 9th Class, 10th Class, 1st Year, 2nd Year and entry tests."],
  ["What will I practise?", "Chapter-wise and subject-wise MCQs, past papers, solved exercises and mock exams."],
  ["How do I get started?", "Pick your course above and press Start Preparation, or email the academy and we will guide you."],
];

const navLinks = [["Home", "#home"], ["Courses", "#courses"], ["Why Us", "#why"], ["About Us", "#about"], ["Contact", "#contact"]];
const strip = ["MCAT", "9th Class", "10th Class", "1st Year", "2nd Year", "Entry Tests", "Online MCQs", "Mock Exams", "Past Papers"];
const dots = "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)";

/* ───────────────── Helpers ───────────────── */

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return; // already in view
    setArmed(true);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect(); }
    }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transitionDelay: on ? `${delay}ms` : "0ms" }} className={`sna-reveal ${armed && !on ? "sna-hide" : ""} ${className}`}>
      {children}
    </div>
  );
}

function QuizCard() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = quiz[i];

  const pick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    if (i === quiz.length - 1) setDone(true);
    else { setI(i + 1); setPicked(null); }
  };
  const restart = () => { setI(0); setPicked(null); setScore(0); setDone(false); };

  return (
    <div className="relative rounded-3xl bg-white p-6 text-[#0B1F4B] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.75)] sm:p-8">
      {!done ? (
        <>
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 font-bold">
              <span className="h-2.5 w-2.5 rounded-full bg-[#0F9D8A]" />
              {q.subject}
            </span>
            <span className="rounded-full bg-[#EEF2FF] px-3 py-1 font-semibold tabular-nums text-[#1F44D1]">
              Score {score}/{quiz.length}
            </span>
          </div>

          <div className="mt-5">
            <div className="flex justify-between text-xs font-semibold text-slate-500">
              <span>Question {i + 1} of {quiz.length}</span>
              <span>{Math.round(((i + (picked !== null ? 1 : 0)) / quiz.length) * 100)}%</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#EEF2FA]">
              <div className="h-full rounded-full bg-gradient-to-r from-[#4F7CFF] to-[#1F44D1] transition-all duration-500" style={{ width: `${((i + (picked !== null ? 1 : 0)) / quiz.length) * 100}%` }} />
            </div>
          </div>

          <p className="mt-6 min-h-[4.5rem] font-[family-name:var(--font-display)] text-2xl font-medium leading-snug">{q.q}</p>

          <ul className="mt-5 space-y-3">
            {q.options.map((o, idx) => {
              const correct = picked !== null && idx === q.answer;
              const wrong = picked === idx && idx !== q.answer;
              return (
                <li key={o}>
                  <button
                    type="button"
                    onClick={() => pick(idx)}
                    disabled={picked !== null}
                    className={`flex w-full items-center gap-4 rounded-xl border-2 px-4 py-3.5 text-left text-[15px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F44D1] ${correct ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                      : wrong ? "border-rose-400 bg-rose-50 text-rose-900"
                        : picked !== null ? "border-[#E8ECF5] text-slate-400"
                          : "border-[#E8ECF5] text-slate-700 hover:-translate-y-0.5 hover:border-[#4F7CFF] hover:bg-[#F5F8FF]"
                      }`}
                  >
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${correct ? "bg-emerald-500 text-white" : wrong ? "bg-rose-500 text-white" : "bg-[#EEF2FA] text-slate-600"}`}>
                      {correct ? "✓" : wrong ? "✕" : String.fromCharCode(65 + idx)}
                    </span>
                    {o}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 min-h-[5.5rem]" aria-live="polite">
            {picked !== null && (
              <div className="rounded-xl bg-[#F5F7FB] p-4 text-sm leading-6 text-slate-600">
                <span className="font-bold text-[#0B1F4B]">{picked === q.answer ? "Correct. " : "Not quite. "}</span>
                {q.why}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={next}
            disabled={picked === null}
            className="mt-2 w-full rounded-full bg-gradient-to-r from-[#1F44D1] to-[#4F7CFF] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition disabled:cursor-not-allowed disabled:opacity-40 enabled:hover:-translate-y-0.5"
          >
            {i === quiz.length - 1 ? "See my result" : "Next question"}
          </button>
        </>
      ) : (
        <div className="py-6 text-center">
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#FFD66B] to-[#F5B027] font-[family-name:var(--font-display)] text-5xl font-bold shadow-xl shadow-amber-500/30">
            {score}/{quiz.length}
          </div>
          <h3 className="mt-6 font-[family-name:var(--font-display)] text-3xl font-semibold">
            {score === quiz.length ? "Perfect score!" : score >= 2 ? "Well done!" : "Good start!"}
          </h3>
          <p className="mx-auto mt-3 max-w-xs text-slate-600">
            This was a four-question taste. Our courses have chapter-wise MCQs and full mock exams.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a href="#courses" className="rounded-full bg-[#0B1F4B] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#1F44D1]">Choose a course</a>
            <button type="button" onClick={restart} className="rounded-full border-2 border-[#DDE3F0] px-7 py-3.5 text-sm font-bold transition hover:border-[#1F44D1]">Try again</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ───────────────── Page ───────────────── */

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
      setShowTop(window.scrollY > 700);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const spot = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const shown = courses.filter((c) => filter === "All" || c.group === filter);

  return (
    <div style={fontVars} className="min-h-screen scroll-smooth bg-[#F5F7FB] font-[family-name:var(--font-body)] text-[#0B1F4B] antialiased">
      <style>{`
        html { scroll-behavior: smooth; }
        section[id] { scroll-margin-top: 80px; }
        @keyframes sna-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-14px) } }
        @keyframes sna-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        @keyframes sna-aurora { 0%,100% { transform: translate(0,0) scale(1) } 50% { transform: translate(40px,-30px) scale(1.15) } }
        @keyframes sna-shine { from { background-position: 0% 50% } to { background-position: 200% 50% } }
        .sna-float { animation: sna-float 6s ease-in-out infinite; }
        .sna-float-slow { animation: sna-float 8s ease-in-out -2s infinite; }
        .sna-marquee { animation: sna-marquee 34s linear infinite; }
        .sna-aurora { animation: sna-aurora 14s ease-in-out infinite; }
        .sna-aurora-2 { animation: sna-aurora 18s ease-in-out -6s infinite reverse; }
        .sna-shine { background-size: 200% auto; animation: sna-shine 6s linear infinite; }
        .sna-reveal { transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); }
        .sna-hide { opacity: 0; transform: translateY(28px); }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .sna-float, .sna-float-slow, .sna-marquee, .sna-aurora, .sna-aurora-2, .sna-shine { animation: none; }
          .sna-reveal, .sna-hide { opacity: 1; transform: none; transition: none; }
        }
      `}</style>

      {/* scroll progress */}
      <div className="fixed inset-x-0 top-0 z-[60] h-1 bg-transparent" aria-hidden>
        <div className="h-full bg-gradient-to-r from-[#4F7CFF] via-[#F5B027] to-[#FB7185]" style={{ width: `${progress}%` }} />
      </div>

      {/* ───────── Navbar ───────── */}
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F44D1]">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#1F44D1] to-[#0B1F4B] font-[family-name:var(--font-display)] text-lg font-bold text-[#F5B027] shadow-lg shadow-blue-900/25">SN</span>
            <span className="leading-tight">
              <span className="block font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight">Sir Najum Academy</span>
              <span className="block text-xs text-slate-500">Learn Today, Lead Tomorrow</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 text-[15px] font-semibold text-slate-600 lg:flex">
            {navLinks.map(([label, href]) => (
              <a key={label} href={href} className="relative py-1 transition-colors hover:text-[#0B1F4B] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-[#F5B027] after:transition-transform hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F44D1]">{label}</a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a href="#courses" className="hidden rounded-full bg-gradient-to-r from-[#1F44D1] to-[#4F7CFF] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 sm:inline-block">Start Learning</a>
            <details className="relative lg:hidden">
              <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-[#DDE3F0] bg-white [&::-webkit-details-marker]:hidden">
                <span className="sr-only">Menu</span>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M4 7h16M4 12h16M4 17h16" /></svg>
              </summary>
              <div className="absolute right-0 mt-3 w-56 rounded-2xl border border-[#DDE3F0] bg-white p-2 shadow-xl">
                {navLinks.map(([label, href]) => (
                  <a key={label} href={href} className="block rounded-xl px-4 py-3 text-sm font-semibold hover:bg-[#F5F7FB]">{label}</a>
                ))}
                <a href="#courses" className="mt-1 block rounded-xl bg-[#1F44D1] px-4 py-3 text-center text-sm font-bold text-white">Start Learning</a>
              </div>
            </details>
          </div>
        </nav>
      </header>

      {/* ───────── Hero ───────── */}
      <section id="home" onMouseMove={spot} className="relative overflow-hidden bg-[#071738] text-white" style={{ backgroundImage: dots, backgroundSize: "28px 28px" }}>
        <div className="sna-aurora pointer-events-none absolute -right-32 -top-32 h-[34rem] w-[34rem] rounded-full bg-[#4F7CFF]/45 blur-[110px]" aria-hidden />
        <div className="sna-aurora-2 pointer-events-none absolute -left-40 top-1/2 h-[30rem] w-[30rem] rounded-full bg-[#6D3FE0]/35 blur-[110px]" aria-hidden />
        <div className="sna-aurora pointer-events-none absolute bottom-0 right-1/4 h-[22rem] w-[22rem] rounded-full bg-[#F5B027]/20 blur-[110px]" aria-hidden />
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(480px circle at var(--mx, 70%) var(--my, 30%), rgba(120,160,255,0.22), transparent 60%)" }} aria-hidden />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-36 pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:pt-28">
          <div>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-blue-100 backdrop-blur">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F5B027] opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F5B027]" />
              </span>
              Welcome to Sir Najum Academy
            </p>

            <h2 className="mt-8 font-[family-name:var(--font-display)] text-5xl font-semibold leading-[1.04] tracking-tight md:text-7xl">
              Your success starts with{" "}
              <span className="sna-shine bg-gradient-to-r from-[#FFD66B] via-[#FF9F43] to-[#FFD66B] bg-clip-text text-transparent">quality education.</span>
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-blue-100/90">
              Get the best preparation for MCAT, 9th, 10th, 1st Year and 2nd Year. Practice MCQs, attempt online tests and achieve your academic goals with confidence.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#courses" className="rounded-full bg-gradient-to-r from-[#FFC94D] to-[#F5B027] px-8 py-4 text-[15px] font-extrabold text-[#0B1F4B] shadow-[0_14px_34px_-10px_rgba(245,176,39,0.9)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Explore Courses</a>
              <a href="#about" className="rounded-full border border-white/30 bg-white/5 px-8 py-4 text-[15px] font-bold backdrop-blur transition hover:border-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Learn More</a>
            </div>

            <p className="mt-8 text-sm text-blue-200/80">Try the practice quiz on the right: it works, click an answer.</p>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-4 -rotate-3 rounded-[2rem] border border-white/15 bg-white/5" aria-hidden />
            <QuizCard />
            <div className="sna-float absolute -left-8 top-1/3 hidden items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 text-[#0B1F4B] shadow-xl backdrop-blur xl:flex">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FBBF24] to-[#E8920C] text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></svg>
              </span>
              <span className="text-sm leading-tight"><span className="block font-bold">Instant feedback</span><span className="text-slate-500">On every answer</span></span>
            </div>
            <div className="sna-float-slow absolute -bottom-8 -right-4 hidden items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 text-[#0B1F4B] shadow-xl backdrop-blur xl:flex">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F7CFF] to-[#1F44D1] text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>
              </span>
              <span className="text-sm leading-tight"><span className="block font-bold">Track progress</span><span className="text-slate-500">After every test</span></span>
            </div>
          </div>
        </div>

        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-10 w-full text-[#F5F7FB]" aria-hidden>
          <path fill="currentColor" d="M0 60V30C240 0 480 0 720 20s480 30 720 0v40z" />
        </svg>
      </section>

      {/* ───────── Strip ───────── */}
      <div className="overflow-hidden py-7" aria-hidden>
        <div className="sna-marquee flex w-max gap-12 whitespace-nowrap">
          {[...strip, ...strip].map((s, i) => (
            <span key={i} className="flex items-center gap-12 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#0B1F4B]/30">
              {s}
              <span className="h-2 w-2 rounded-full bg-[#F5B027]" />
            </span>
          ))}
        </div>
      </div>

      {/* ───────── Courses ───────── */}
      <section id="courses" className="mx-auto max-w-7xl px-6 py-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#EEF2FF] px-4 py-1.5 text-sm font-bold text-[#1F44D1]">Our programs</span>
          <h2 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight md:text-6xl">Explore our courses</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">Choose your class or test preparation program and start your journey towards success.</p>
        </Reveal>

        <Reveal delay={100} className="mt-10 flex flex-wrap justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full px-6 py-2.5 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F44D1] ${filter === f ? "bg-[#0B1F4B] text-white shadow-lg shadow-blue-900/25" : "border border-[#DDE3F0] bg-white text-slate-600 hover:border-[#1F44D1] hover:text-[#1F44D1]"}`}
            >
              {f}
            </button>
          ))}
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((c, idx) => (
            <Reveal key={c.title} delay={idx * 70} className="h-full">
              <article className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#E4E9F5] bg-white p-8 transition duration-500 hover:-translate-y-2 ${c.glow}`}>
                <div className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${c.grad} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30`} aria-hidden />
                <div className="relative flex items-start justify-between">
                  <span className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${c.grad} font-[family-name:var(--font-display)] text-2xl font-bold text-white shadow-lg transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110`}>{c.mark}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${c.tint} ${c.text}`}>{c.level}</span>
                </div>
                <h3 className="relative mt-8 font-[family-name:var(--font-display)] text-2xl font-semibold">{c.title}</h3>
                <p className="relative mt-3 flex-1 leading-7 text-slate-600">{c.description}</p>
                <a href="#contact" className={`relative mt-8 inline-flex w-fit items-center gap-2 text-[15px] font-bold ${c.text}`}>
                  Start Preparation
                  <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── Why us (bento) ───────── */}
      <section id="why" className="relative overflow-hidden bg-[#071738] py-24 text-white" style={{ backgroundImage: dots, backgroundSize: "28px 28px" }}>
        <div className="sna-aurora pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#4F7CFF]/30 blur-[100px]" aria-hidden />
        <div className="sna-aurora-2 pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#F5B027]/20 blur-[100px]" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight md:text-6xl">Why choose Sir Najum Academy?</h2>
            <p className="mt-4 text-lg leading-8 text-blue-100/80">Everything you need to practise, measure and improve, in one place.</p>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            <Reveal className="md:col-span-2">
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.06] p-8 backdrop-blur transition hover:bg-white/[0.09]">
                <h3 className="font-[family-name:var(--font-display)] text-3xl font-semibold">Online MCQs</h3>
                <p className="mt-3 max-w-md text-lg leading-8 text-blue-100/80">Practice subject-wise and chapter-wise questions.</p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {["Biology", "Chemistry", "Physics", "Mathematics"].map((s, k) => (
                    <div key={s} className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold">
                      {s}
                      <span className="h-1.5 w-20 overflow-hidden rounded-full bg-white/15"><span className="block h-full rounded-full bg-gradient-to-r from-[#4F7CFF] to-[#F5B027]" style={{ width: `${55 + k * 12}%` }} /></span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="h-full rounded-3xl border border-white/10 bg-gradient-to-br from-[#6D3FE0]/70 to-[#1F44D1]/60 p-8 transition hover:-translate-y-1">
                <h3 className="font-[family-name:var(--font-display)] text-3xl font-semibold">Mock Tests</h3>
                <p className="mt-3 text-lg leading-8 text-blue-100/90">Evaluate your preparation through practice exams.</p>
                <div className="mt-8 flex h-24 items-end gap-2" aria-hidden>
                  {[35, 55, 45, 70, 62, 88].map((h, k) => (
                    <span key={k} className="flex-1 rounded-t-md bg-white/70" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="h-full rounded-3xl border border-white/10 bg-gradient-to-br from-[#F5B027] to-[#E8920C] p-8 text-[#0B1F4B] transition hover:-translate-y-1">
                <h3 className="font-[family-name:var(--font-display)] text-3xl font-semibold">Exam Preparation</h3>
                <p className="mt-3 text-lg font-medium leading-8">Build confidence for board and entry tests.</p>
              </div>
            </Reveal>

            <Reveal delay={200} className="md:col-span-2">
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.06] p-8 backdrop-blur transition hover:bg-white/[0.09]">
                <h3 className="font-[family-name:var(--font-display)] text-3xl font-semibold">Past papers and solved exercises</h3>
                <p className="mt-3 max-w-lg text-lg leading-8 text-blue-100/80">Improve your concepts with chapter-wise tests, past papers, notes and solved exercises for board exams.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── How it works ───────── */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight md:text-6xl">How it works</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">Four simple steps from first question to exam day.</p>
        </Reveal>
        <ol className="relative mt-16 grid gap-10 md:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-8 hidden border-t-2 border-dashed border-[#C5CFEA] md:block" aria-hidden />
          {steps.map(([t, d], i) => (
            <li key={t} className="relative text-center">
              <Reveal delay={i * 120}>
                <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#1F44D1] to-[#0B1F4B] font-[family-name:var(--font-display)] text-2xl font-bold text-[#F5B027] shadow-xl shadow-blue-900/25 ring-8 ring-[#F5F7FB]">{i + 1}</span>
                <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-semibold">{t}</h3>
                <p className="mx-auto mt-2 max-w-[16rem] leading-7 text-slate-600">{d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── About ───────── */}
      <section id="about" className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal>
          <div className="grid items-center gap-12 overflow-hidden rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-900/5 md:p-14 lg:grid-cols-2">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight tracking-tight md:text-5xl">About Sir Najum Academy</h2>
              <p className="mt-6 text-lg leading-9 text-slate-600">Sir Najum Academy is an educational platform designed to help students prepare for school examinations, intermediate classes and competitive entry tests through quality learning resources, MCQs and online practice.</p>
              <a href="#contact" className="mt-8 inline-block rounded-full bg-[#0B1F4B] px-8 py-4 text-[15px] font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#1F44D1]">Get in touch</a>
            </div>
            <div className="grid gap-4">
              {[["Learn", "Clear notes and solved exercises.", "from-[#4F7CFF] to-[#1F44D1]"], ["Practice", "MCQs and past papers by chapter.", "from-[#2DD4BF] to-[#0F9D8A]"], ["Succeed", "Mock exams that mirror the real thing.", "from-[#FBBF24] to-[#E8920C]"]].map(([t, d, g]) => (
                <div key={t} className="flex items-center gap-5 rounded-2xl border border-[#DDE3F0] bg-[#F9FAFD] p-5 transition hover:translate-x-2 hover:bg-white hover:shadow-lg">
                  <span className={`h-14 w-2 shrink-0 rounded-full bg-gradient-to-b ${g}`} />
                  <div><h3 className="font-[family-name:var(--font-display)] text-xl font-semibold">{t}</h3><p className="mt-1 text-slate-600">{d}</p></div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────── FAQ ───────── */}
      <section className="mx-auto max-w-3xl px-6 pb-24">
        <Reveal>
          <h2 className="text-center font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight md:text-5xl">Common questions</h2>
          <div className="mt-10 space-y-4">
            {faqs.map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-[#DDE3F0] bg-white p-6 transition open:shadow-lg">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#1F44D1] transition-transform group-open:rotate-45">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden><path d="M12 5v14M5 12h14" /></svg>
                  </span>
                </summary>
                <p className="mt-4 leading-7 text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ───────── CTA ───────── */}
      <section id="contact" className="px-6 pb-24">
        <Reveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#071738] px-8 py-24 text-center text-white md:px-16" style={{ backgroundImage: dots, backgroundSize: "28px 28px" }}>
            <div className="sna-aurora pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#4F7CFF]/50 blur-[90px]" aria-hidden />
            <div className="sna-aurora-2 pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-[#F5B027]/35 blur-[90px]" aria-hidden />
            <h2 className="relative mx-auto max-w-3xl font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight tracking-tight md:text-6xl">Ready to start your preparation?</h2>
            <p className="relative mx-auto mt-6 max-w-xl text-lg text-blue-100/90">Join Sir Najum Academy and take the next step towards your success.</p>
            <a href="mailto:info@sirnajumacademy.com" className="relative mt-10 inline-block rounded-full bg-gradient-to-r from-[#FFC94D] to-[#F5B027] px-10 py-4 text-[15px] font-extrabold text-[#0B1F4B] shadow-[0_14px_34px_-10px_rgba(245,176,39,0.9)] transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Contact Academy</a>
          </div>
        </Reveal>
      </section>

      {/* ───────── Footer ───────── */}
      <footer className="bg-[#050F26] text-blue-100/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 text-sm md:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#1F44D1] to-[#0B1F4B] font-[family-name:var(--font-display)] text-sm font-bold text-[#F5B027]">SN</span>
            {/* <span>© {new Date().getFullYear()} Sir Najum Academy. All Rights Reserved.</span> */}
            <span>© 2026 Sir Najum Academy. All Rights Reserved.</span>
          </div>
          <div className="flex flex-wrap justify-center gap-7 font-semibold">
            {navLinks.map(([label, href]) => (
              <a key={label} href={href} className="transition-colors hover:text-white">{label}</a>
            ))}
          </div>
        </div>
      </footer>

      {/* back to top */}
      <a
        href="#home"
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#0B1F4B] text-[#F5B027] shadow-xl shadow-blue-900/30 transition duration-300 hover:-translate-y-1 ${showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 19V5M6 11l6-6 6 6" /></svg>
      </a>
    </div>
  );
}
