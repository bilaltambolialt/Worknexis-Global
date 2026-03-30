import { useEffect, useState } from "react";
// import logo from "./assets/logo.png"; // ❌ logo removed

export default function App() {
  return (
    <div className="relative overflow-hidden">
      <Particles />
      <Navbar />
      <Hero />
      <Services />
      <Process />
      <About />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

/* ---------------- PARTICLES BACKGROUND ---------------- */
function Particles() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 35 }, (_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        delay: Math.random() * 6,
      }))
    );
  }, []);

  return (
    <div className="fixed inset-0 -z-10 bg-gradient-to-br from-[#050816] via-black to-[#0b1120]">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute w-1 h-1 bg-primary rounded-full opacity-40 animate-float"
          style={{
            top: `${p.top}%`,
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ---------------- NAVBAR ---------------- */
function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-black/50 backdrop-blur border-b border-white/10">
      <div className="w-full px-4 h-20 flex justify-between items-center">

        {/* 🔥 BRAND TEXT LOGO */}
        <h1 className="text-xl md:text-2xl font-extrabold tracking-widest bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(99,102,241,0.8)]">
          Worknexis Global
        </h1>

        <ul className="hidden md:flex gap-8 text-sm text-white/80">
          <NavLink label="Services" to="#services" />
          <NavLink label="Process" to="#process" />
          <NavLink label="About" to="#about" />
          <NavLink label="Contact" to="#contact" />
        </ul>

        <a
          href="#contact"
          className="px-4 py-2 rounded-lg bg-primary shadow-[0_0_20px_rgba(99,102,241,0.7)] hover:shadow-[0_0_35px_rgba(99,102,241,1)] transition"
        >
          Get Started
        </a>
      </div>
    </nav>
  );
}

function NavLink({ label, to }) {
  return (
    <li>
      <a
        href={to}
        className="relative hover:text-primary transition after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-primary hover:after:w-full after:transition-all"
      >
        {label}
      </a>
    </li>
  );
}

/* ---------------- HERO ---------------- */
function Hero() {
  return (
    <section className="pt-32 md:pt-36 pb-20 px-6 text-center">

      {/* 🔥 BIG BRAND TEXT */}
      <h1 className="text-3xl md:text-5xl font-extrabold tracking-widest mb-6 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-logo-glow">
        Worknexis Global
      </h1>

      <h1 className="text-4xl md:text-6xl font-bold animate-fade-up">
        Your Vision. Our Prompts.
        <br />
        <span className="text-primary">Digital Products, Built Fast.</span>
      </h1>

      <p className="max-w-2xl mx-auto mt-4 text-white/70 animate-fade-up delay-200">
        We build websites, ERP platforms, factory management systems,
        dashboards, and enterprise software using AI-powered automation.
      </p>

      <div className="mt-8">
        <a
          href="#contact"
          className="px-8 py-4 bg-primary rounded-lg shadow-[0_0_25px_rgba(99,102,241,0.8)]"
        >
          Start Your Build
        </a>
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
function Services() {
  return (
    <section id="services" className="py-20 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12">
        Our Services
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        <ServiceCard
          title="AI Website Development"
          points={[
            "Business & startup websites",
            "Modern UI/UX & mobile-first design",
            "SEO & performance optimized",
            "Rapid AI-assisted delivery",
          ]}
        />
        <ServiceCard
          title="ERP & Factory Systems"
          points={[
            "Production & inventory systems",
            "Billing, reporting & dashboards",
            "Role-based access control",
            "Scalable enterprise architecture",
          ]}
        />
        <ServiceCard
          title="Automation & AI Solutions"
          points={[
            "Workflow automation",
            "Admin panels & internal tools",
            "Custom AI integrations",
            "System-to-system APIs",
          ]}
        />
      </div>
    </section>
  );
}

function ServiceCard({ title, points }) {
  return (
    <div className="border border-white/10 bg-black/40 p-8 rounded-xl hover:scale-105 hover:shadow-[0_0_25px_rgba(99,102,241,0.4)] transition">
      <h3 className="text-primary text-xl mb-4">{title}</h3>
      <ul className="text-white/70 text-sm space-y-2">
        {points.map((p, i) => (
          <li key={i}>• {p}</li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- PROCESS ---------------- */
function Process() {
  const steps = [
    {
      title: "Requirement Analysis",
      desc: "Understanding business goals & workflows.",
    },
    {
      title: "AI Prompt Engineering",
      desc: "Generating systems using optimized prompts.",
    },
    {
      title: "Human Quality Review",
      desc: "Ensuring security & performance standards.",
    },
    {
      title: "Launch & Support",
      desc: "Deployment, monitoring & updates.",
    },
  ];

  return (
    <section id="process" className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12">
        Our Process
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <div
            key={i}
            className="border border-white/10 p-6 rounded-xl text-center hover:border-primary transition"
          >
            <span className="text-primary text-2xl font-bold">
              0{i + 1}
            </span>
            <h3 className="mt-3 font-semibold">{s.title}</h3>
            <p className="mt-1 text-white/70 text-sm">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-5xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-8">About Us</h2>

      <p className="text-white/70 leading-relaxed">
        Worknexis Global delivers next-generation digital solutions for MSMEs,
        factories, and enterprises. We specialize in websites, ERP
        systems, factory management platforms, dashboards, and
        automation tools that improve efficiency and scalability.
      </p>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-black/60">
      <h2 className="text-3xl font-bold text-center mb-8">
        Contact Us
      </h2>

      <form className="max-w-xl mx-auto grid gap-4">
        <input className="bg-dark border border-white/10 p-3 rounded-lg" placeholder="Your Name" />
        <input className="bg-dark border border-white/10 p-3 rounded-lg" placeholder="Email Address" />
        <textarea className="bg-dark border border-white/10 p-3 rounded-lg" rows="4" placeholder="Tell us about your project" />
        <button className="bg-primary py-3 rounded-lg shadow-[0_0_20px_rgba(99,102,241,0.8)]">
          Send Message
        </button>
      </form>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="border-t border-white/10 py-6 text-center text-white/50 text-sm">
      <p>📧 contact@sapekai.com</p>
      <p>📞 +91 9423544867</p>
      <p className="mt-2">© 2025 Worknexis Global Pvt Ltd. All rights reserved.</p>
    </footer>
  );
}

/* ---------------- SCROLL TO TOP ---------------- */
function ScrollToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 md:hidden bg-primary p-3 rounded-full shadow-[0_0_25px_rgba(99,102,241,0.9)]"
    >
      ↑
    </button>
  );
}