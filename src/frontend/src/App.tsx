import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle,
  ChevronDown,
  Clock,
  Facebook,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Star,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

const VIDEOS = [
  "/assets/uploads/videoplayback_2-019d239b-4550-77bf-a164-55bf80a1b46c-1.mp4",
  "/assets/uploads/videoplayback_3-019d239b-563f-72d1-9389-6c45129b71aa-2.mp4",
  "/assets/uploads/videoplayback_1-019d239b-909b-731a-83e8-ce49f5d83044-3.mp4",
  "/assets/uploads/videoplayback_4-019d239b-966e-703e-a6b1-4382d2552e98-4.mp4",
  "/assets/uploads/videoplayback-019d239b-9d4c-73c9-9d9b-bc69a3f98f84-5.mp4",
];

const MARQUEE_ITEMS = [
  "Women Only Gym",
  "CrossFit Training",
  "PCOD Specialist",
  "Personal Training",
  "Weight Loss",
  "Diet Plans",
  "Zumba Classes",
  "Functional Training",
  "Thyroid Program",
  "Weight Gain",
];

const PROGRAMS = [
  {
    num: "01",
    title: "Personal Training",
    badge: "Most Popular",
    img: "/assets/generated/personal-training.dim_800x600.jpg",
  },
  {
    num: "02",
    title: "CrossFit",
    badge: "Women Only Batches",
    img: "/assets/generated/crossfit-women.dim_1200x800.jpg",
  },
  {
    num: "03",
    title: "Weight Loss",
    badge: "Results in 30 Days",
    img: "/assets/generated/gym-interior.dim_1200x800.jpg",
  },
  {
    num: "04",
    title: "Diet Planning",
    badge: "Included in Plans",
    img: "/assets/generated/diet-nutrition.dim_800x600.jpg",
  },
  {
    num: "05",
    title: "Zumba & Cardio",
    badge: "Super Fun",
    img: "/assets/generated/zumba-class.dim_800x600.jpg",
  },
  {
    num: "06",
    title: "Functional Training",
    badge: "All Levels",
    img: "/assets/generated/cardio-zone.dim_800x600.jpg",
  },
];

const REVIEWS = [
  {
    name: "Riya Sharma",
    program: "Weight Loss Program",
    text: "Best Gym, Advance machinery, top class trainers. Jennie ma'am is amazing — she truly understands women's fitness needs. Lost 12kg in 3 months!",
    initial: "R",
  },
  {
    name: "Priyanka Gupta",
    program: "PCOD Program",
    text: "Great vibes and fabulous staff. Being women-only makes you feel so comfortable and confident. Lost 10kg in 3 months with their PCOD program.",
    initial: "P",
  },
  {
    name: "Sunita K.",
    program: "Personal Training",
    text: "In love with the gym atmosphere and most liking, the owner ❤️ Jennie di is so supportive and motivating. She pushed me beyond my limits!",
    initial: "S",
  },
  {
    name: "Anita Verma",
    program: "Thyroid Program",
    text: "I had thyroid issues and was very hesitant. Jennie ma'am designed a specific program. My energy levels are through the roof now. Best investment ever!",
    initial: "A",
  },
  {
    name: "Meena Rawat",
    program: "CrossFit",
    text: "The CrossFit sessions are so much fun and effective! Never thought I could do CrossFit but the trainers make it so approachable. Lost 8kg and gained strength!",
    initial: "M",
  },
  {
    name: "Kavita Mehta",
    program: "Elite Plan",
    text: "The diet plan was incredible — all Indian food, no boring salads! Combined with workout I lost 12kg in 4 months. The whole team is so warm.",
    initial: "K",
  },
];

const CREDENTIALS = [
  { icon: "🏆", title: "GMSA Certified", sub: "National recognition" },
  {
    icon: "🥇",
    title: "Rao Shri Krishan Classic",
    sub: "Certificate of Honour",
  },
  {
    icon: "🔬",
    title: "PCOD / PCOS Specialist",
    sub: "Hormonal fitness expert",
  },
  { icon: "💪", title: "CrossFit Trainer", sub: "Functional fitness coach" },
  { icon: "🥗", title: "Nutrition Coach", sub: "Indian diet planning" },
  { icon: "❤️", title: "500+ Lives Changed", sub: "Trusted across Gurugram" },
];

const FAQS = [
  {
    q: "Is The FitPro Gym exclusively for women?",
    a: "Yes, absolutely. The FitPro Gym & CrossFit is 100% women-only. Every corner, every floor, every batch is exclusively for women. You'll never feel judged or uncomfortable here.",
  },
  {
    q: "Do you have programs for PCOD and PCOS?",
    a: "Yes! Ms. Jennie Nuhani is one of Gurugram's few trainers with deep specialization in PCOD, PCOS, and thyroid fitness. We have dedicated programs with hormone-friendly workouts and anti-inflammatory Indian diet plans.",
  },
  {
    q: "Can I try before joining?",
    a: "Absolutely! We offer a completely FREE 1-day trial with no payment required and zero commitment. You get a full gym tour, meet Jennie personally, a fitness assessment, and can try any class.",
  },
  {
    q: "What are your operating hours?",
    a: "Morning: Mon–Fri 6:00 AM–11:00 AM, Sat 7:00 AM–11:00 AM, Sun 7:00 AM–10:00 AM. Evening: Mon–Fri 4:00 PM–9:00 PM, Sat 4:00 PM–8:00 PM, Sun by appointment.",
  },
  {
    q: "Are EMI options available for memberships?",
    a: "Yes! Easy EMI is available for all our plans. Call us at 085954 91039 for details on EMI options and current offers.",
  },
  {
    q: "What's included in the diet plans?",
    a: "All diet plans use real Indian food — no boring salads or starvation diets. Our nutrition coach creates anti-inflammatory, PCOD-friendly meal plans designed around your health condition and fitness goals.",
  },
  {
    q: "Do you offer postpartum fitness programs?",
    a: "Yes, we have specialized postpartum programs designed to help new mothers safely regain strength and fitness after delivery. Jennie has expertise in postpartum recovery and can create a personalized plan for you.",
  },
];

export default function App() {
  const { actor } = useActor();
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [nextVideoIndex, setNextVideoIndex] = useState(1);
  const [transitioning, setTransitioning] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    program: "",
    preferredDay: "",
    preferredTime: "",
    healthCondition: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const next = (currentVideoIndex + 1) % VIDEOS.length;
      setNextVideoIndex(next);
      setTransitioning(true);
      setTimeout(() => {
        setCurrentVideoIndex(next);
        setTransitioning(false);
      }, 1000);
    }, 6000);
    return () => clearInterval(interval);
  }, [currentVideoIndex]);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    const elements = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale",
    );
    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.program) {
      toast.error("Please fill in required fields (Name, Phone, Program)");
      return;
    }
    setSubmitting(true);
    try {
      await actor?.createFreeTrial({
        name: formData.name,
        phone: formData.phone,
        age: formData.age ? BigInt(formData.age) : undefined,
        program: formData.program,
        preferredDay: formData.preferredDay || "Any",
        preferredTime: formData.preferredTime || "Any",
        healthCondition: formData.healthCondition || undefined,
      });
      setSubmitted(true);
      toast.success(
        "Your free trial is booked! We'll confirm on WhatsApp within 2 hours.",
      );
    } catch (_err) {
      toast.error("Something went wrong. Please call us at 085954 91039");
    } finally {
      setSubmitting(false);
    }
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { label: "HOME", id: "hero" },
    { label: "PROGRAMS", id: "programs" },
    { label: "PCOD CARE", id: "pcod" },
    { label: "TRANSFORMS", id: "transformations" },
    { label: "TRAINERS", id: "trainer" },
    { label: "PRICING", id: "pricing" },
    { label: "CONTACT", id: "contact" },
  ];

  return (
    <div
      className="min-h-screen"
      style={{ background: "#0B0B0D", color: "#fff" }}
    >
      <Toaster theme="dark" />

      {/* STICKY NAV */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4"
        style={{
          background: "rgba(11,11,13,0.92)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}
        data-ocid="nav.panel"
      >
        <div className="flex items-center gap-2">
          <span className="font-montserrat font-black text-xl tracking-widest">
            <span className="text-white">THE FIT</span>
            <span style={{ color: "#D12A73" }}>PRO</span>
          </span>
        </div>
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="font-montserrat text-xs font-600 tracking-widest text-gray-300 hover:text-white transition-colors"
              data-ocid={`nav.${link.label.toLowerCase().replace(" ", "_")}.link`}
            >
              {link.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo("booking")}
            className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full font-montserrat text-sm font-700 text-white transition-all hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #C2185B, #D12A73)",
              boxShadow: "0 0 20px rgba(194,24,91,0.4)",
            }}
            data-ocid="nav.book_trial.button"
          >
            Book Free Trial
          </button>
          <button
            type="button"
            className="lg:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-ocid="nav.mobile_menu.toggle"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col pt-20 px-8 gap-6"
          style={{ background: "rgba(11,11,13,0.98)" }}
          data-ocid="nav.mobile_menu.panel"
        >
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="font-montserrat text-lg font-700 tracking-widest text-left text-white border-b border-white/10 pb-4"
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => scrollTo("booking")}
            className="mt-4 px-6 py-3 rounded-full font-montserrat text-base font-700 text-white"
            style={{ background: "linear-gradient(135deg, #C2185B, #D12A73)" }}
            data-ocid="nav.mobile_book_trial.button"
          >
            Book Free Trial
          </button>
        </div>
      )}

      {/* HERO SECTION */}
      <section
        id="hero"
        className="relative w-full overflow-hidden"
        style={{ height: "100vh", minHeight: 600 }}
      >
        {/* Video layers */}
        {VIDEOS.map((src, i) => (
          <video
            key={src}
            ref={(el) => {
              videoRefs.current[i] = el;
            }}
            src={src}
            autoPlay
            muted
            playsInline
            loop
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              opacity:
                i === currentVideoIndex
                  ? transitioning
                    ? 0
                    : 1
                  : i === nextVideoIndex && transitioning
                    ? 1
                    : 0,
              transition: "opacity 1s ease-in-out",
              zIndex:
                i === nextVideoIndex && transitioning
                  ? 1
                  : i === currentVideoIndex
                    ? 2
                    : 0,
            }}
          />
        ))}
        {/* Dark overlay + vignette */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.75) 100%)",
          }}
        />

        {/* Hero content */}
        <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-6">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-montserrat font-600 tracking-widest mb-6"
            style={{
              background: "rgba(194,24,91,0.25)",
              border: "1px solid rgba(194,24,91,0.5)",
              color: "#F48FB1",
            }}
          >
            ♀ Only For Females · Sector 7 Gurugram
          </div>
          <h1
            className="font-montserrat font-black text-white mb-4 leading-none tracking-tight"
            style={{ fontSize: "clamp(3rem, 10vw, 7rem)" }}
          >
            SHAPE YOUR
            <br />
            <span style={{ color: "#D12A73" }}>BODY</span>
          </h1>
          <p
            className="font-inter text-gray-300 max-w-2xl mb-8"
            style={{ fontSize: "clamp(0.95rem, 2vw, 1.2rem)", lineHeight: 1.7 }}
          >
            Gurugram's #1 women-only gym &amp; CrossFit studio by Ms. Jennie
            Nuhani.
            <br />
            Specialist programs for PCOD, PCOS &amp; Thyroid management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button
              type="button"
              onClick={() => scrollTo("booking")}
              className="px-8 py-4 rounded-full font-montserrat font-800 text-white text-base tracking-wide transition-all hover:scale-105 hover:shadow-magenta"
              style={{
                background: "linear-gradient(135deg, #C2185B, #D12A73)",
                boxShadow: "0 0 30px rgba(194,24,91,0.5)",
              }}
              data-ocid="hero.book_trial.button"
            >
              Book Free Trial →
            </button>
            <a
              href="https://wa.me/918595491039"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 rounded-full font-montserrat font-700 text-white text-base tracking-wide flex items-center justify-center gap-2 transition-all hover:bg-white/10"
              style={{ border: "2px solid rgba(255,255,255,0.5)" }}
              data-ocid="hero.whatsapp.button"
            >
              💬 WhatsApp Us
            </a>
          </div>
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {[
              { value: "500+", label: "Members" },
              { value: "4.8★", label: "Google Rating" },
              { value: "159", label: "Reviews" },
              { value: "100%", label: "Women Only" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="font-montserrat font-900 text-2xl md:text-3xl"
                  style={{ color: "#D12A73" }}
                >
                  {stat.value}
                </div>
                <div className="font-inter text-xs text-gray-400 tracking-widest uppercase mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          {/* Video dots */}
          <div className="absolute bottom-8 flex gap-2">
            {VIDEOS.map((vid, i) => (
              <button
                type="button"
                key={vid}
                onClick={() => {
                  setCurrentVideoIndex(i);
                  setNextVideoIndex((i + 1) % VIDEOS.length);
                }}
                className="rounded-full transition-all"
                style={{
                  width: i === currentVideoIndex ? 24 : 8,
                  height: 8,
                  background:
                    i === currentVideoIndex
                      ? "#D12A73"
                      : "rgba(255,255,255,0.4)",
                }}
                data-ocid={`hero.video_dot.${i + 1}`}
              />
            ))}
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-8 z-20 flex flex-col items-center gap-1 text-gray-400">
          <span className="font-inter text-xs tracking-widest">SCROLL</span>
          <ChevronDown size={16} className="animate-bounce" />
        </div>
      </section>

      {/* SCROLLING MARQUEE */}
      <div
        className="overflow-hidden py-4"
        style={{
          background: "#1A0912",
          borderTop: "1px solid rgba(194,24,91,0.3)",
          borderBottom: "1px solid rgba(194,24,91,0.3)",
        }}
      >
        <div
          className="flex animate-marquee whitespace-nowrap"
          style={{ width: "max-content" }}
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable marquee duplication
            <span key={`m-${i}`} className="flex items-center gap-4 mx-4">
              <span className="font-montserrat font-700 text-sm tracking-widest text-white uppercase">
                {item}
              </span>
              <span style={{ color: "#D12A73", fontSize: "1.2rem" }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="py-24 px-6 md:px-12 lg:px-24"
        style={{ background: "#0F0A0D" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="reveal-left">
              <div
                className="font-montserrat text-xs tracking-widest mb-4"
                style={{ color: "#D12A73" }}
              >
                ABOUT THE FITPRO
              </div>
              <h2
                className="font-montserrat font-900 text-white mb-6 leading-tight"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
              >
                NOT JUST A GYM.
                <br />
                <span style={{ color: "#D12A73" }}>A SAFE SPACE</span>
                <br />
                TO TRANSFORM.
              </h2>
              <p className="font-inter text-gray-400 mb-8 leading-relaxed">
                Founded by Ms. Jennie Nuhani, The FitPro Gym &amp; CrossFit was
                built on one powerful belief — every woman deserves a safe,
                judgment-free space to become her strongest self. From
                personalized training to PCOD-specific programs, every session
                is designed around female physiology.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  {
                    icon: "🏆",
                    title: "GMSA Certified",
                    sub: "Professional Trainer",
                  },
                  {
                    icon: "💪",
                    title: "CrossFit Specialist",
                    sub: "Functional Fitness Expert",
                  },
                  {
                    icon: "🩺",
                    title: "PCOD/PCOS Expert",
                    sub: "Hormonal Health Specialist",
                  },
                  {
                    icon: "🥗",
                    title: "Nutrition Coach",
                    sub: "Personalised Indian Diet Plans",
                  },
                ].map((c) => (
                  <div
                    key={c.title}
                    className="flex items-start gap-3 p-4 rounded-2xl"
                    style={{
                      background: "rgba(194,24,91,0.08)",
                      border: "1px solid rgba(194,24,91,0.2)",
                    }}
                  >
                    <span className="text-2xl">{c.icon}</span>
                    <div>
                      <div className="font-montserrat font-700 text-sm text-white">
                        {c.title}
                      </div>
                      <div className="font-inter text-xs text-gray-500">
                        {c.sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <blockquote
                className="italic font-inter text-gray-300 text-sm border-l-4 pl-4 mb-8"
                style={{ borderColor: "#D12A73" }}
              >
                "Every woman has the strength inside her. My job is to help her
                find it — and never let her forget it."
                <footer
                  className="mt-2 font-montserrat font-600 text-xs"
                  style={{ color: "#D12A73" }}
                >
                  — Ms. Jennie Nuhani, Founder
                </footer>
              </blockquote>
              <button
                type="button"
                onClick={() => scrollTo("booking")}
                className="px-7 py-3 rounded-full font-montserrat font-700 text-sm text-white transition-all hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #C2185B, #D12A73)",
                }}
                data-ocid="about.start_journey.button"
              >
                Start Your Journey →
              </button>
            </div>
            <div className="relative reveal-right">
              <div
                className="rounded-3xl overflow-hidden relative"
                style={{ boxShadow: "0 0 60px rgba(194,24,91,0.25)" }}
              >
                <img
                  src="/assets/uploads/image-019d23b5-c772-704a-82e2-2784ed00aba5-1.png"
                  alt="Jennie Nuhani - Founder & Head Trainer"
                  className="w-full object-cover"
                  style={{ height: 500 }}
                />
                <div className="absolute top-4 left-0 right-0 flex justify-center">
                  <div className="font-montserrat font-800 text-xs tracking-widest text-white bg-pink-700/80 px-4 py-2 rounded-full uppercase shadow-lg">
                    ✨ This is the Founder
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 grid grid-cols-2 gap-3">
                {[
                  { value: "500+", label: "Members" },
                  { value: "4.8★", label: "Rating" },
                  { value: "74+", label: "Photos" },
                  { value: "100%", label: "Women Only" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="text-center p-3 rounded-2xl"
                    style={{
                      background: "#1A0912",
                      border: "1px solid rgba(194,24,91,0.3)",
                    }}
                  >
                    <div
                      className="font-montserrat font-900 text-lg"
                      style={{ color: "#D12A73" }}
                    >
                      {s.value}
                    </div>
                    <div className="font-inter text-xs text-gray-400">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section
        id="programs"
        className="py-24 px-6 md:px-12 lg:px-24"
        style={{ background: "#0B0B0D" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="font-montserrat text-xs tracking-widest mb-4 reveal"
              style={{ color: "#D12A73" }}
            >
              WHAT WE OFFER
            </div>
            <h2
              className="font-montserrat font-900 text-white reveal reveal-delay-1"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
            >
              PROGRAMS BUILT
              <br />
              <span style={{ color: "#D12A73" }}>FOR WOMEN</span>
            </h2>
            <p className="font-inter text-gray-400 mt-4 max-w-xl mx-auto">
              Every program is crafted specifically for the female body, female
              hormones, and female goals. No compromise.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAMS.map((p) => (
              <div
                key={p.num}
                className="group relative rounded-3xl overflow-hidden cursor-pointer transition-transform hover:scale-105"
                style={{
                  border: "1px solid rgba(255,255,255,0.07)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                }}
                data-ocid={`programs.program.${p.num}`}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.1) 60%)",
                    }}
                  />
                </div>
                <div className="p-6" style={{ background: "#13080E" }}>
                  <div className="flex items-start justify-between mb-2">
                    <span
                      className="font-montserrat font-900 text-4xl"
                      style={{ color: "rgba(194,24,91,0.3)" }}
                    >
                      {p.num}
                    </span>
                    <Badge
                      className="text-xs font-montserrat font-600"
                      style={{
                        background: "rgba(194,24,91,0.2)",
                        color: "#F48FB1",
                        border: "1px solid rgba(194,24,91,0.4)",
                      }}
                    >
                      {p.badge}
                    </Badge>
                  </div>
                  <h3 className="font-montserrat font-800 text-xl text-white tracking-wide">
                    {p.title}
                  </h3>
                  <div
                    className="mt-3 flex items-center gap-1"
                    style={{ color: "#D12A73" }}
                  >
                    <span className="font-montserrat text-sm font-600">
                      Learn More
                    </span>
                    <span>↗</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PCOD / SPECIALIST SECTION */}
      <section
        id="pcod"
        className="py-24 px-6 md:px-12 lg:px-24"
        style={{ background: "#150818" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-montserrat font-600 tracking-widest mb-6"
              style={{
                background: "rgba(194,24,91,0.15)",
                border: "1px solid rgba(194,24,91,0.4)",
                color: "#F48FB1",
              }}
            >
              ♀ Specialist Programs Available
            </div>
          </div>
          <div className="text-center mb-12">
            <h2
              className="font-montserrat font-900 text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
            >
              SPECIALIST CARE
              <br />
              <span style={{ color: "#D12A73" }}>PCOD · PCOS</span>
              <br />
              THYROID PROGRAMS
            </h2>
            <p className="font-inter text-gray-400 mt-4 max-w-2xl mx-auto">
              Ms. Jennie is one of Gurugram's very few trainers with deep
              specialization in hormonal health fitness for women with PCOD,
              PCOS, and thyroid conditions.
            </p>
          </div>
          {/* Condition tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            {[
              "PCOD",
              "PCOS",
              "Thyroid",
              "Weight Gain",
              "Postpartum",
              "Hormone Balance",
            ].map((tag) => (
              <span
                key={tag}
                className="px-5 py-2 rounded-full font-montserrat font-600 text-sm"
                style={{
                  background: "rgba(194,24,91,0.15)",
                  border: "1px solid rgba(194,24,91,0.4)",
                  color: "#F48FB1",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          {/* 4 steps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                num: "01",
                title: "Personalized Assessment",
                desc: "Complete health & fitness review before starting. Your program is built around your condition — not a template.",
              },
              {
                num: "02",
                title: "Hormone-Friendly Workouts",
                desc: "Specially designed protocols that support hormonal regulation. Low-stress on your system, high-result on your body.",
              },
              {
                num: "03",
                title: "Specialized Nutrition",
                desc: "Anti-inflammatory, PCOD-friendly diet charts using real Indian food. No starvation — just smart eating.",
              },
              {
                num: "04",
                title: "Ongoing Monitoring",
                desc: "Regular check-ins, body composition tracking, and plan adjustments. You are never alone in this journey.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="p-6 rounded-3xl reveal"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(194,24,91,0.2)",
                }}
              >
                <div
                  className="font-montserrat font-900 text-5xl mb-4"
                  style={{ color: "rgba(194,24,91,0.4)" }}
                >
                  {step.num}
                </div>
                <h3 className="font-montserrat font-700 text-white text-base mb-3">
                  {step.title}
                </h3>
                <p className="font-inter text-gray-400 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a
              href="https://wa.me/918595491039"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-montserrat font-700 text-white transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #C2185B, #D12A73)",
                boxShadow: "0 0 30px rgba(194,24,91,0.4)",
              }}
              data-ocid="pcod.consultation.button"
            >
              Book PCOD Consultation →
            </a>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section
        id="gallery"
        className="py-24 px-6 md:px-12 lg:px-24"
        style={{ background: "#0B0B0D" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="font-montserrat text-xs tracking-widest mb-4"
              style={{ color: "#D12A73" }}
            >
              INSIDE THE FITPRO
            </div>
            <h2
              className="font-montserrat font-900 text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
            >
              OUR SPACE
              <br />
              <span style={{ color: "#D12A73" }}>YOUR VIBE</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              {
                img: "/assets/generated/gym-interior.dim_1200x800.jpg",
                caption: "Training Floor",
              },
              {
                img: "/assets/generated/crossfit-women.dim_1200x800.jpg",
                caption: "CrossFit Zone",
              },
              {
                img: "/assets/generated/personal-training.dim_800x600.jpg",
                caption: "Personal Training",
              },
              {
                img: "/assets/generated/zumba-class.dim_800x600.jpg",
                caption: "Zumba Classes",
              },
              {
                img: "/assets/generated/diet-nutrition.dim_800x600.jpg",
                caption: "Nutrition Corner",
              },
              {
                img: "/assets/generated/cardio-zone.dim_800x600.jpg",
                caption: "Cardio Zone",
              },
              {
                img: "/assets/generated/trainer-jennie.dim_600x700.jpg",
                caption: "Team FitPro",
                wide: true,
              },
            ].map((item, idx) => (
              <div
                key={item.caption}
                className={`group relative rounded-2xl overflow-hidden reveal-scale ${item.wide ? "col-span-2" : ""}`}
                style={{ aspectRatio: item.wide ? "2/1" : "4/3" }}
                data-ocid={`gallery.item.${idx + 1}`}
              >
                <img
                  src={item.img}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 flex items-end p-4"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)",
                  }}
                >
                  <span className="font-montserrat font-600 text-sm text-white tracking-wide">
                    {item.caption}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSFORMATIONS SECTION */}
      <section
        id="transformations"
        className="py-24 px-6 md:px-12 lg:px-24"
        style={{ background: "#0F0A0D" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="font-montserrat text-xs tracking-widest mb-4 reveal"
              style={{ color: "#D12A73" }}
            >
              REAL RESULTS
            </div>
            <h2
              className="font-montserrat font-900 text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
            >
              REAL WOMEN.
              <br />
              <span style={{ color: "#D12A73" }}>REAL CHANGE.</span>
            </h2>
            <p className="font-inter text-gray-400 mt-4">
              No filters. No fake claims. Just what happens when the right
              program meets real dedication.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Neha S.",
                result: "Lost 14kg in 4 months · PCOD managed",
                quote:
                  "I had tried everything for 2 years. Jennie ma'am understood my PCOD and created the perfect plan. I feel like a completely different person.",
                color: "#8B0038",
              },
              {
                name: "Priya M.",
                result: "Lost 9kg · Thyroid levels improved",
                quote:
                  "My thyroid levels improved and I feel more energetic than I did at 25. The team here is so supportive and motivating.",
                color: "#6B0030",
              },
              {
                name: "Ritu A.",
                result: "Lost 11kg · Gained confidence",
                quote:
                  "Being a women-only gym made such a difference. I could actually focus. Amazing trainers, amazing atmosphere, amazing results.",
                color: "#9C1B4C",
              },
            ].map((t, i) => (
              <div
                key={t.name}
                className="rounded-3xl overflow-hidden reveal-scale"
                style={{
                  border: "1px solid rgba(194,24,91,0.3)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                }}
                data-ocid={`transformations.item.${i + 1}`}
              >
                <div className="grid grid-cols-2 h-56">
                  <div className="relative overflow-hidden">
                    <img
                      src="/assets/generated/transformation-before.dim_400x600.jpg"
                      alt="Before"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute bottom-2 left-2 font-montserrat font-900 text-xs tracking-widest text-white bg-black/60 px-2 py-1 rounded">
                      BEFORE
                    </div>
                  </div>
                  <div className="relative overflow-hidden">
                    <img
                      src="/assets/generated/transformation-after.dim_400x600.jpg"
                      alt="After"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute bottom-2 right-2 font-montserrat font-900 text-xs tracking-widest text-white bg-pink-700/80 px-2 py-1 rounded">
                      AFTER
                    </div>
                  </div>
                </div>
                <div className="p-6" style={{ background: "#13080E" }}>
                  <div className="font-montserrat font-800 text-white text-lg mb-1">
                    {t.name}
                  </div>
                  <div
                    className="font-montserrat font-600 text-xs mb-4"
                    style={{ color: "#D12A73" }}
                  >
                    {t.result}
                  </div>
                  <p className="font-inter text-gray-400 text-sm leading-relaxed italic">
                    "{t.quote}"
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINER SECTION */}
      <section
        id="trainer"
        className="py-24 px-6 md:px-12 lg:px-24"
        style={{ background: "#0B0B0D" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="font-montserrat text-xs tracking-widest mb-4"
              style={{ color: "#D12A73" }}
            >
              YOUR TRAINER
            </div>
            <h2
              className="font-montserrat font-900 text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
            >
              MEET JENNIE
              <br />
              <span style={{ color: "#D12A73" }}>NUHANI</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative reveal-left">
              <div
                className="rounded-3xl overflow-hidden"
                style={{ boxShadow: "0 0 80px rgba(194,24,91,0.3)" }}
              >
                <img
                  src="/assets/uploads/image-019d23b5-c772-704a-82e2-2784ed00aba5-1.png"
                  alt="Jennie Nuhani"
                  className="w-full object-cover"
                  style={{ height: 520 }}
                />
              </div>
              <div
                className="absolute -bottom-4 -right-4 px-6 py-4 rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, #C2185B, #D12A73)",
                }}
              >
                <div className="font-montserrat font-900 text-xl text-white">
                  Founder &
                </div>
                <div className="font-montserrat font-700 text-sm text-white/80">
                  Head Trainer
                </div>
              </div>
            </div>
            <div className="reveal-right">
              <p className="font-inter text-gray-400 leading-relaxed mb-8">
                A powerhouse trainer with a heart for every woman's wellness
                journey. Jennie Nuhani built The FitPro Gym from the ground up
                with certifications, competition experience, and a deep
                understanding of women's fitness — including PCOD, PCOS, thyroid
                conditions, and postpartum recovery. Every session is personal.
                Every plan is custom. Every result is earned together.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {CREDENTIALS.map((c) => (
                  <div
                    key={c.title}
                    className="flex items-start gap-3 p-4 rounded-2xl"
                    style={{
                      background: "rgba(194,24,91,0.08)",
                      border: "1px solid rgba(194,24,91,0.2)",
                    }}
                  >
                    <span className="text-xl">{c.icon}</span>
                    <div>
                      <div className="font-montserrat font-700 text-xs text-white">
                        {c.title}
                      </div>
                      <div className="font-inter text-xs text-gray-500">
                        {c.sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <blockquote
                className="italic font-inter text-gray-300 text-sm border-l-4 pl-4 mb-8"
                style={{ borderColor: "#D12A73" }}
              >
                "Every woman has the strength inside her. My job is to help her
                find it — and never let her forget it."
                <footer
                  className="mt-2 font-montserrat font-600 text-xs"
                  style={{ color: "#D12A73" }}
                >
                  — Ms. Jennie Nuhani
                </footer>
              </blockquote>
              <a
                href="https://wa.me/918595491039"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-montserrat font-700 text-sm text-white transition-all hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #C2185B, #D12A73)",
                }}
                data-ocid="trainer.chat_jennie.button"
              >
                💬 Chat with Jennie →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section
        id="pricing"
        className="py-24 px-6 md:px-12 lg:px-24"
        style={{ background: "#0F0A0D" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="font-montserrat text-xs tracking-widest mb-4 reveal"
              style={{ color: "#D12A73" }}
            >
              MEMBERSHIP PLANS
            </div>
            <h2
              className="font-montserrat font-900 text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
            >
              HONEST.
              <br />
              <span style={{ color: "#D12A73" }}>TRANSPARENT. PRICING.</span>
            </h2>
            <p className="font-inter text-gray-400 mt-4">
              No hidden charges. No surprise fees. Just great training at honest
              prices.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              {
                label: "Monthly",
                price: "₹1,200",
                original: null,
                period: "per month",
                save: null,
                best: false,
                features: [
                  "Full Gym Access",
                  "Cardio & Weights Section",
                  "Group Fitness Classes",
                  "Locker Facility",
                ],
                cta: "Get Started",
              },
              {
                label: "Quarterly",
                price: "₹2,999",
                original: "₹3,600",
                period: "3 months",
                save: "Save ₹601",
                best: false,
                features: [
                  "Full Gym Access",
                  "CrossFit Classes",
                  "Group Fitness",
                  "Personal Training (2x)",
                ],
                cta: "Get Started",
              },
              {
                label: "Half Yearly",
                price: "₹4,999",
                original: "₹7,200",
                period: "6 months",
                save: "Save ₹2,201",
                best: true,
                features: [
                  "Everything in Quarterly",
                  "Diet Plan Included",
                  "Monthly Progress Check",
                  "Priority Batch Booking",
                ],
                cta: "Get This Plan",
              },
              {
                label: "Yearly",
                price: "₹8,199",
                original: "₹14,400",
                period: "12 months",
                save: "Save ₹6,201 + FREE Gym Bag",
                best: false,
                features: [
                  "Everything in Half Yearly",
                  "1 Month Personal Training FREE",
                  "FREE Gym Bag 🎁",
                  "Pay in Easy EMI",
                ],
                cta: "Get Yearly",
              },
            ].map((plan, i) => (
              <div
                key={plan.label}
                className="relative rounded-3xl p-6 flex flex-col reveal"
                style={{
                  background: plan.best
                    ? "linear-gradient(135deg, #2A0E1B, #3A1024)"
                    : "#13080E",
                  border: plan.best
                    ? "2px solid #D12A73"
                    : "1px solid rgba(255,255,255,0.08)",
                  boxShadow: plan.best
                    ? "0 0 40px rgba(194,24,91,0.3)"
                    : "none",
                }}
                data-ocid={`pricing.plan.${i + 1}`}
              >
                {plan.best && (
                  <div
                    className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1 rounded-full font-montserrat font-700 text-xs"
                    style={{ background: "#D12A73", color: "#fff" }}
                  >
                    ⭐ Best Value
                  </div>
                )}
                <div className="font-montserrat font-700 text-sm tracking-widest text-gray-400 uppercase mb-4">
                  {plan.label}
                </div>
                {plan.original && (
                  <div className="font-inter text-sm line-through text-gray-500 mb-1">
                    {plan.original}
                  </div>
                )}
                <div className="font-montserrat font-900 text-3xl text-white mb-1">
                  {plan.price}
                </div>
                <div className="font-inter text-xs text-gray-400 mb-2">
                  {plan.period}
                </div>
                {plan.save && (
                  <div
                    className="font-montserrat font-600 text-xs mb-4"
                    style={{ color: "#D12A73" }}
                  >
                    {plan.save}
                  </div>
                )}
                <ul className="flex-1 mb-6 space-y-2">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 font-inter text-sm text-gray-300"
                    >
                      <CheckCircle
                        size={14}
                        className="mt-0.5 flex-shrink-0"
                        style={{ color: "#D12A73" }}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => scrollTo("booking")}
                  className="w-full py-3 rounded-2xl font-montserrat font-700 text-sm transition-all hover:scale-105"
                  style={{
                    background: plan.best
                      ? "linear-gradient(135deg, #C2185B, #D12A73)"
                      : "rgba(194,24,91,0.15)",
                    border: plan.best
                      ? "none"
                      : "1px solid rgba(194,24,91,0.4)",
                    color: "#fff",
                  }}
                  data-ocid={`pricing.plan.${i + 1}.button`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
          <p className="text-center font-inter text-sm text-gray-500">
            💳 Pay in easy EMI available · All plans include 1 Day FREE Trial
            first · Call
            <a
              href="tel:08595491039"
              className="ml-1"
              style={{ color: "#D12A73" }}
            >
              085954 91039
            </a>{" "}
            for current offers
          </p>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section
        id="reviews"
        className="py-24 px-6 md:px-12 lg:px-24"
        style={{ background: "#0B0B0D" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="font-montserrat text-xs tracking-widest mb-4 reveal"
              style={{ color: "#D12A73" }}
            >
              MEMBER REVIEWS
            </div>
            <h2
              className="font-montserrat font-900 text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
            >
              WHAT OUR
              <br />
              <span style={{ color: "#D12A73" }}>MEMBERS SAY</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {REVIEWS.map((r, i) => (
              <div
                key={r.name}
                className="p-6 rounded-3xl reveal"
                style={{
                  background: "#13080E",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
                data-ocid={`reviews.item.${i + 1}`}
              >
                <div className="flex gap-0.5 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} fill="#D12A73" color="#D12A73" />
                  ))}
                </div>
                <p className="font-inter text-gray-300 text-sm leading-relaxed mb-6 italic">
                  "{r.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-montserrat font-900 text-white"
                    style={{
                      background: "linear-gradient(135deg, #C2185B, #D12A73)",
                    }}
                  >
                    {r.initial}
                  </div>
                  <div>
                    <div className="font-montserrat font-700 text-sm text-white">
                      {r.name}
                    </div>
                    <div className="font-inter text-xs text-gray-500">
                      {r.program}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} fill="#D12A73" color="#D12A73" />
                ))}
              </div>
              <span className="font-montserrat font-700 text-white">4.8</span>
              <span className="font-inter text-gray-400 text-sm">
                · 159 Google Reviews · Trusted by 500+ Women in Gurugram · Since
                2018 · Sector 7, New Colony
              </span>
            </div>
            <br />
            <a
              href="https://g.co/kgs/fitprogurugram"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-montserrat font-600 text-sm transition-all hover:scale-105"
              style={{
                border: "1px solid rgba(194,24,91,0.5)",
                color: "#F48FB1",
              }}
              data-ocid="reviews.see_all.button"
            >
              See All Reviews →
            </a>
          </div>
        </div>
      </section>

      {/* BOOKING FORM SECTION */}
      <section
        id="booking"
        className="py-24 px-6 md:px-12 lg:px-24"
        style={{ background: "#0F0A0D" }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="font-montserrat text-xs tracking-widest mb-4"
              style={{ color: "#D12A73" }}
            >
              BOOK NOW · IT'S FREE
            </div>
            <h2
              className="font-montserrat font-900 text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
            >
              TRY BEFORE
              <br />
              <span style={{ color: "#D12A73" }}>YOU JOIN</span>
            </h2>
            <p className="font-inter text-gray-400 mt-4">
              1 day free trial — no payment, no commitment.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: features + contact */}
            <div>
              <div className="space-y-6 mb-10">
                {[
                  {
                    icon: "🎯",
                    title: "What You Get in Your Free Trial",
                    desc: "Full gym tour, meet Jennie personally, fitness assessment, try any class — completely free. No strings attached.",
                  },
                  {
                    icon: "🔒",
                    title: "100% Women-Only Space",
                    desc: "Every corner, every floor — exclusively for women. Come alone, come comfortable. Zero judgment, always.",
                  },
                  {
                    icon: "📲",
                    title: "WhatsApp Confirmation",
                    desc: "Book the form and get your slot confirmed within 2 hours directly on WhatsApp by our team.",
                  },
                  {
                    icon: "🩺",
                    title: "PCOD/PCOS? Mention It.",
                    desc: "Note your condition in the form. Jennie will personally ensure your trial addresses your specific health needs.",
                  },
                ].map((f) => (
                  <div
                    key={f.title}
                    className="flex gap-4 p-5 rounded-2xl"
                    style={{
                      background: "rgba(194,24,91,0.07)",
                      border: "1px solid rgba(194,24,91,0.2)",
                    }}
                  >
                    <span className="text-2xl">{f.icon}</span>
                    <div>
                      <div className="font-montserrat font-700 text-white text-sm mb-1">
                        {f.title}
                      </div>
                      <p className="font-inter text-gray-400 text-sm">
                        {f.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <a
                  href="tel:08595491039"
                  className="flex items-center gap-3 font-inter text-gray-300 hover:text-white transition-colors"
                  data-ocid="booking.phone.link"
                >
                  <Phone size={16} style={{ color: "#D12A73" }} /> 085954 91039
                </a>
                <a
                  href="https://wa.me/918595491039"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 font-inter text-gray-300 hover:text-white transition-colors"
                  data-ocid="booking.whatsapp.link"
                >
                  <MessageCircle size={16} style={{ color: "#D12A73" }} />{" "}
                  085954 91039 (WhatsApp)
                </a>
                <div className="flex items-start gap-3 font-inter text-gray-300 text-sm">
                  <MapPin
                    size={16}
                    className="mt-0.5 flex-shrink-0"
                    style={{ color: "#D12A73" }}
                  />
                  149-A Ground Floor, Opp. Gurudwara, New Colony, Sector 7,
                  Gurugram 122001
                </div>
              </div>
            </div>
            {/* Right: form */}
            <div
              className="p-8 rounded-3xl reveal"
              style={{
                background: "#13080E",
                border: "1px solid rgba(194,24,91,0.3)",
              }}
              data-ocid="booking.form.panel"
            >
              {submitted ? (
                <div
                  className="text-center py-12"
                  data-ocid="booking.success_state"
                >
                  <div className="text-5xl mb-4">🎉</div>
                  <h3 className="font-montserrat font-800 text-xl text-white mb-3">
                    You're Booked!
                  </h3>
                  <p className="font-inter text-gray-400">
                    We'll confirm your free trial slot on WhatsApp within 2
                    hours. See you at The FitPro! 💪
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <Label className="font-montserrat font-600 text-xs tracking-widest text-gray-400 uppercase mb-2 block">
                      Your Name *
                    </Label>
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="e.g. Priya Sharma"
                      required
                      className="bg-transparent border-white/10 text-white placeholder:text-gray-600 focus:border-pink-600"
                      data-ocid="booking.name.input"
                    />
                  </div>
                  <div>
                    <Label className="font-montserrat font-600 text-xs tracking-widest text-gray-400 uppercase mb-2 block">
                      Phone Number *
                    </Label>
                    <Input
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, phone: e.target.value }))
                      }
                      placeholder="10-digit number"
                      required
                      type="tel"
                      className="bg-transparent border-white/10 text-white placeholder:text-gray-600 focus:border-pink-600"
                      data-ocid="booking.phone.input"
                    />
                  </div>
                  <div>
                    <Label className="font-montserrat font-600 text-xs tracking-widest text-gray-400 uppercase mb-2 block">
                      Age
                    </Label>
                    <Input
                      value={formData.age}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, age: e.target.value }))
                      }
                      placeholder="Your age"
                      type="number"
                      className="bg-transparent border-white/10 text-white placeholder:text-gray-600 focus:border-pink-600"
                      data-ocid="booking.age.input"
                    />
                  </div>
                  <div>
                    <Label className="font-montserrat font-600 text-xs tracking-widest text-gray-400 uppercase mb-2 block">
                      Program Interested In *
                    </Label>
                    <Select
                      onValueChange={(v) =>
                        setFormData((p) => ({ ...p, program: v }))
                      }
                      required
                    >
                      <SelectTrigger
                        className="bg-transparent border-white/10 text-white"
                        data-ocid="booking.program.select"
                      >
                        <SelectValue placeholder="Select a program" />
                      </SelectTrigger>
                      <SelectContent style={{ background: "#1A0912" }}>
                        {[
                          "Personal Training",
                          "CrossFit",
                          "Weight Loss",
                          "Diet Planning",
                          "Zumba & Cardio",
                          "Functional Training",
                          "PCOD/PCOS Program",
                          "Thyroid Program",
                          "Postpartum Recovery",
                        ].map((p) => (
                          <SelectItem
                            key={p}
                            value={p}
                            className="text-white hover:bg-pink-900/30"
                          >
                            {p}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="font-montserrat font-600 text-xs tracking-widest text-gray-400 uppercase mb-2 block">
                        Preferred Day
                      </Label>
                      <Select
                        onValueChange={(v) =>
                          setFormData((p) => ({ ...p, preferredDay: v }))
                        }
                      >
                        <SelectTrigger
                          className="bg-transparent border-white/10 text-white"
                          data-ocid="booking.day.select"
                        >
                          <SelectValue placeholder="Any day" />
                        </SelectTrigger>
                        <SelectContent style={{ background: "#1A0912" }}>
                          {[
                            "Monday",
                            "Tuesday",
                            "Wednesday",
                            "Thursday",
                            "Friday",
                            "Saturday",
                            "Sunday",
                          ].map((d) => (
                            <SelectItem
                              key={d}
                              value={d}
                              className="text-white"
                            >
                              {d}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="font-montserrat font-600 text-xs tracking-widest text-gray-400 uppercase mb-2 block">
                        Preferred Time
                      </Label>
                      <Select
                        onValueChange={(v) =>
                          setFormData((p) => ({ ...p, preferredTime: v }))
                        }
                      >
                        <SelectTrigger
                          className="bg-transparent border-white/10 text-white"
                          data-ocid="booking.time.select"
                        >
                          <SelectValue placeholder="Any time" />
                        </SelectTrigger>
                        <SelectContent style={{ background: "#1A0912" }}>
                          {[
                            "6:00 AM - 8:00 AM",
                            "8:00 AM - 10:00 AM",
                            "10:00 AM - 12:00 PM",
                            "4:00 PM - 6:00 PM",
                            "6:00 PM - 8:00 PM",
                            "8:00 PM - 9:00 PM",
                          ].map((t) => (
                            <SelectItem
                              key={t}
                              value={t}
                              className="text-white"
                            >
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label className="font-montserrat font-600 text-xs tracking-widest text-gray-400 uppercase mb-2 block">
                      Any health condition? (optional)
                    </Label>
                    <Textarea
                      value={formData.healthCondition}
                      onChange={(e) =>
                        setFormData((p) => ({
                          ...p,
                          healthCondition: e.target.value,
                        }))
                      }
                      placeholder="PCOD, thyroid, postpartum, knee pain..."
                      className="bg-transparent border-white/10 text-white placeholder:text-gray-600 focus:border-pink-600 resize-none"
                      rows={3}
                      data-ocid="booking.health_condition.textarea"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-6 rounded-2xl font-montserrat font-800 text-base text-white transition-all hover:scale-105"
                    style={{
                      background: "linear-gradient(135deg, #C2185B, #D12A73)",
                      boxShadow: "0 0 30px rgba(194,24,91,0.4)",
                    }}
                    data-ocid="booking.submit.button"
                  >
                    {submitting ? "Booking..." : "🎯 BOOK MY FREE TRIAL →"}
                  </Button>
                  <p className="text-center font-inter text-xs text-gray-500">
                    🔒 Your info is safe. We never spam or share your data.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* OPENING HOURS */}
      <section
        id="hours"
        className="py-24 px-6 md:px-12 lg:px-24"
        style={{ background: "#0B0B0D" }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div
              className="font-montserrat text-xs tracking-widest mb-4"
              style={{ color: "#D12A73" }}
            >
              OPENING HOURS
            </div>
            <h2
              className="font-montserrat font-900 text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
            >
              GYM <span style={{ color: "#D12A73" }}>TIMINGS</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div
              className="p-8 rounded-3xl"
              style={{
                background: "#13080E",
                border: "1px solid rgba(194,24,91,0.2)",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Clock size={20} style={{ color: "#D12A73" }} />
                <span className="font-montserrat font-800 text-white tracking-widest">
                  MORNING SESSIONS
                </span>
              </div>
              {[
                { day: "Monday – Friday", time: "6:00 AM – 11:00 AM" },
                { day: "Saturday", time: "7:00 AM – 11:00 AM" },
                { day: "Sunday", time: "7:00 AM – 10:00 AM" },
              ].map((row) => (
                <div
                  key={row.day}
                  className="flex justify-between items-center py-3 border-b"
                  style={{ borderColor: "rgba(255,255,255,0.06)" }}
                >
                  <span className="font-inter text-sm text-gray-300">
                    {row.day}
                  </span>
                  <span
                    className="font-montserrat font-600 text-sm"
                    style={{ color: "#D12A73" }}
                  >
                    {row.time}
                  </span>
                </div>
              ))}
            </div>
            <div
              className="p-8 rounded-3xl"
              style={{
                background: "#13080E",
                border: "1px solid rgba(194,24,91,0.2)",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <Clock size={20} style={{ color: "#D12A73" }} />
                <span className="font-montserrat font-800 text-white tracking-widest">
                  EVENING SESSIONS
                </span>
              </div>
              {[
                { day: "Monday – Friday", time: "4:00 PM – 9:00 PM" },
                { day: "Saturday", time: "4:00 PM – 8:00 PM" },
                { day: "Sunday", time: "By Appointment" },
              ].map((row) => (
                <div
                  key={row.day}
                  className="flex justify-between items-center py-3 border-b"
                  style={{ borderColor: "rgba(255,255,255,0.06)" }}
                >
                  <span className="font-inter text-sm text-gray-300">
                    {row.day}
                  </span>
                  <span
                    className="font-montserrat font-600 text-sm"
                    style={{ color: "#D12A73" }}
                  >
                    {row.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-center font-inter text-sm text-gray-500 mt-6">
            📞 NEED A CUSTOM BATCH TIMING? CALL US:
            <a
              href="tel:08595491039"
              className="ml-1"
              style={{ color: "#D12A73" }}
            >
              085954 91039
            </a>
          </p>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section
        id="faq"
        className="py-24 px-6 md:px-12 lg:px-24"
        style={{ background: "#0F0A0D" }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div
              className="font-montserrat text-xs tracking-widest mb-4"
              style={{ color: "#D12A73" }}
            >
              FAQ
            </div>
            <h2
              className="font-montserrat font-900 text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
            >
              COMMON <span style={{ color: "#D12A73" }}>QUESTIONS</span>
            </h2>
          </div>
          <Accordion
            type="single"
            collapsible
            className="space-y-4"
            data-ocid="faq.panel"
          >
            {FAQS.map((faq, i) => (
              <AccordionItem
                key={faq.q.substring(0, 20)}
                value={`faq-${i}`}
                className="rounded-2xl px-6 reveal"
                style={{
                  background: "#13080E",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
                data-ocid={`faq.item.${i + 1}`}
              >
                <AccordionTrigger className="font-montserrat font-700 text-sm text-white text-left py-5 hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="font-inter text-gray-400 text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* MAP SECTION */}
      <section
        id="map"
        className="py-24 px-6 md:px-12 lg:px-24"
        style={{ background: "#0B0B0D" }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div
              className="font-montserrat text-xs tracking-widest mb-4"
              style={{ color: "#D12A73" }}
            >
              FIND US
            </div>
            <h2
              className="font-montserrat font-900 text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
            >
              VISIT THE
              <br />
              <span style={{ color: "#D12A73" }}>FITPRO GYM</span>
            </h2>
            <p className="font-inter text-gray-400 mt-3 text-sm">
              Sector 7, New Colony, Gurugram — easily accessible, near Gurudwara
              Road.
            </p>
          </div>
          <div
            className="rounded-3xl overflow-hidden"
            style={{ height: 400, border: "1px solid rgba(194,24,91,0.3)" }}
          >
            <iframe
              title="The FitPro Gym Location"
              src="https://maps.google.com/maps?q=149-A+Ground+Floor,+New+Colony,+Sector+7,+Gurugram+122001&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="py-24 px-6 md:px-12 lg:px-24"
        style={{ background: "#0F0A0D" }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div
              className="font-montserrat text-xs tracking-widest mb-4"
              style={{ color: "#D12A73" }}
            >
              CONTACT
            </div>
            <h2
              className="font-montserrat font-900 text-white"
              style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}
            >
              GET IN <span style={{ color: "#D12A73" }}>TOUCH</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              {
                icon: <MapPin size={24} style={{ color: "#D12A73" }} />,
                title: "Address",
                content:
                  "149-A Ground Floor, Opposite New Colony Gurudwara Road, New Colony, Sector 7, Gurugram 122001",
              },
              {
                icon: <Phone size={24} style={{ color: "#D12A73" }} />,
                title: "Phone & WhatsApp",
                content: "085954 91039 / 9990459997",
              },
              {
                icon: <Clock size={24} style={{ color: "#D12A73" }} />,
                title: "Timings",
                content: "Mon–Sat: 6AM–11AM & 4PM–9PM\nSunday: 7AM–10AM",
              },
              {
                icon: <span style={{ color: "#D12A73", fontSize: 24 }}>♀</span>,
                title: "Important",
                content: "100% Women Only Gym & CrossFit",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="p-6 rounded-3xl text-center"
                style={{
                  background: "#13080E",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div className="flex justify-center mb-4">{c.icon}</div>
                <div className="font-montserrat font-700 text-sm text-white mb-2 tracking-wide">
                  {c.title}
                </div>
                <p className="font-inter text-gray-400 text-xs leading-relaxed whitespace-pre-line">
                  {c.content}
                </p>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/918595491039"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-montserrat font-700 text-white transition-all hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #C2185B, #D12A73)",
              }}
              data-ocid="contact.whatsapp.button"
            >
              💬 WhatsApp to Visit
            </a>
            <a
              href="https://maps.google.com/maps?q=149-A+Ground+Floor,+New+Colony,+Sector+7,+Gurugram+122001"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-montserrat font-700 text-white transition-all hover:scale-105"
              style={{
                border: "2px solid rgba(194,24,91,0.6)",
                color: "#F48FB1",
              }}
              data-ocid="contact.directions.button"
            >
              📍 Get Directions on Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#080509" }}>
        {/* Magenta accent band */}
        <div
          className="h-1"
          style={{
            background:
              "linear-gradient(90deg, transparent, #D12A73, transparent)",
          }}
        />
        <div className="px-6 md:px-12 lg:px-24 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
              {/* Brand */}
              <div className="md:col-span-1 reveal">
                <div className="font-montserrat font-black text-2xl tracking-widest mb-4">
                  <span className="text-white">THE FIT</span>
                  <span style={{ color: "#D12A73" }}>PRO</span>
                </div>
                <p className="font-inter text-gray-400 text-sm leading-relaxed mb-6">
                  Gurugram's #1 women-only gym & CrossFit studio. Total fitness
                  for females by Ms. Jennie Nuhani.
                </p>
                <div className="flex gap-3">
                  <a
                    href="https://wa.me/918595491039"
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                    style={{
                      background: "rgba(194,24,91,0.2)",
                      border: "1px solid rgba(194,24,91,0.4)",
                    }}
                    data-ocid="footer.facebook.link"
                  >
                    <Facebook size={16} style={{ color: "#D12A73" }} />
                  </a>
                  <a
                    href="https://wa.me/918595491039"
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                    style={{
                      background: "rgba(194,24,91,0.2)",
                      border: "1px solid rgba(194,24,91,0.4)",
                    }}
                    data-ocid="footer.instagram.link"
                  >
                    <Instagram size={16} style={{ color: "#D12A73" }} />
                  </a>
                  <a
                    href="https://wa.me/918595491039"
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                    style={{
                      background: "rgba(194,24,91,0.2)",
                      border: "1px solid rgba(194,24,91,0.4)",
                    }}
                    data-ocid="footer.whatsapp.link"
                  >
                    <MessageCircle size={16} style={{ color: "#D12A73" }} />
                  </a>
                </div>
              </div>
              {/* Navigate */}
              <div>
                <div className="font-montserrat font-700 text-xs tracking-widest text-gray-400 uppercase mb-5">
                  📍 Navigate
                </div>
                <ul className="space-y-3">
                  {[
                    "About Us",
                    "Services",
                    "PCOD Program",
                    "Transformations",
                    "Our Trainer",
                    "FAQ",
                  ].map((link) => (
                    <li key={link}>
                      <button
                        type="button"
                        onClick={() =>
                          scrollTo(
                            link
                              .toLowerCase()
                              .replace(" ", "-")
                              .replace(" ", "-"),
                          )
                        }
                        className="font-inter text-sm text-gray-400 hover:text-white transition-colors"
                        data-ocid={`footer.nav.${link.toLowerCase().replace(/ /g, "_")}.link`}
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Programs */}
              <div>
                <div className="font-montserrat font-700 text-xs tracking-widest text-gray-400 uppercase mb-5">
                  Programs
                </div>
                <ul className="space-y-3">
                  {[
                    "Personal Training",
                    "CrossFit",
                    "PCOD / PCOS",
                    "Weight Loss",
                    "Zumba",
                    "Membership Plans",
                  ].map((prog) => (
                    <li key={prog}>
                      <button
                        type="button"
                        onClick={() => scrollTo("programs")}
                        className="font-inter text-sm text-gray-400 hover:text-white transition-colors"
                      >
                        {prog}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Contact */}
              <div>
                <div className="font-montserrat font-700 text-xs tracking-widest text-gray-400 uppercase mb-5">
                  Contact
                </div>
                <div className="space-y-3">
                  <p className="font-inter text-sm text-gray-400">
                    📍 149-A, Sector 7, New Colony, Gurugram 122001
                  </p>
                  <p className="font-inter text-sm text-gray-400">
                    📞 085954 91039
                  </p>
                  <p className="font-inter text-sm text-gray-400">
                    ⏰ Mon–Sat 6AM–11AM & 4–9PM
                  </p>
                  <p
                    className="font-inter text-sm"
                    style={{ color: "#F48FB1" }}
                  >
                    ♀ Women Only
                  </p>
                </div>
              </div>
            </div>
            <div
              className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 reveal"
              style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              <p className="font-inter text-sm text-gray-500">
                © {new Date().getFullYear()} The FitPro Gym & CrossFit by Jennie
                Nuhani. All rights reserved.
              </p>
              <p className="font-inter text-xs text-gray-600">
                ♀ Women Only · Safe Space · Made with ❤️ in Gurugram
              </p>
              <p
                className="font-inter text-xs"
                style={{ color: "rgba(194,24,91,0.6)" }}
              >
                © {new Date().getFullYear()}. Built with love using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#D12A73" }}
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* WATERMARK */}
      <div
        className="w-full overflow-hidden flex items-center justify-center py-8 select-none pointer-events-none"
        style={{ background: "#050307", userSelect: "none" }}
        aria-hidden="true"
      >
        <span
          className="font-montserrat font-black text-center tracking-widest block w-full text-center reveal"
          style={{
            fontSize: "clamp(20px, 8vw, 200px)",
            color: "rgba(255,255,255,0.05)",
            letterSpacing: "0.15em",
            lineHeight: 1.1,
          }}
        >
          THE FIT PRO
        </span>
      </div>
    </div>
  );
}
