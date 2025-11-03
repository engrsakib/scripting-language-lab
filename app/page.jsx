"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"

// প্রফেশনাল আইকনের জন্য lucide-react ইম্পোর্ট করা হয়েছে
import {
  Menu, X, BookOpen, Zap, UserPlus, MessageCircle,
  Calendar, Award, Search, BarChart, Shield, Library,
  Users, Star, ArrowRight, Brain, Presentation, Code,
  Palette, Mic, Target, Heart, Briefcase, ChevronRight,
  ChevronDown, Globe, Linkedin, Twitter, Github, CheckCircle,
  Settings // Settings এবং CheckCircle আইকন ইম্পোর্ট করা হয়েছে
} from "lucide-react"

/**
 * -----------------------------------------------------------------
 * [NEW] Animated Component Variants (for Framer Motion)
 * -----------------------------------------------------------------
 * অ্যানিমেশনের জন্য রি-ইউজেবল ভ্যারিয়েন্ট (reusable variants)
 */
const fadeIn = (direction = "up", duration = 0.6) => ({
  hidden: {
    opacity: 0,
    y: direction === "up" ? 20 : direction === "down" ? -20 : 0,
    x: direction === "left" ? 20 : direction === "right" ? -20 : 0,
  },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: { duration, ease: "easeOut" }
  }
});

const staggerContainer = (staggerChildren = 0.1) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerChildren,
    },
  },
});

/**
 * HOME PAGE - Tailwind CSS (Forced Light Theme)
 * Author: Md. Nazmussakib (Upgraded by Gemini)
 *
 * Design principles:
 * - Hardcoded light theme classes (e.g., bg-white) to override dark mode.
 */
export default function Home() {
  const [user, setUser] = useState(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    // ডেমো পারপাসে, ইউজারকে ২ সেকেন্ড পর লোড করা হচ্ছে
    const timer = setTimeout(() => {
      // setUser({ name: "Sakib" }); // লগ-ইন টেস্ট করার জন্য এটি আন-কমেন্ট করুন
    }, 2000);
    // fetchUser() // আপনার আসল ফেচ ফাংশন
    return () => clearTimeout(timer);
  }, [])

  // আপনার আসল ইউজার ফেচিং লজিক
  const fetchUser = async () => {
    try {
      const res = await fetch("/api/user/profile")
      if (res.ok) {
        const data = await res.json()
        setUser(data)
      }
    } catch (err) {
      console.error("User fetch failed:", err)
    }
  }

  // FAQ সেকশনের জন্য একটি সহজ অ্যাকর্ডিয়ন (Accordion) কম্পোনেন্ট
  const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false)
    return (
      <motion.div variants={fadeIn("up")} className="border-b border-gray-200">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-between w-full py-5 text-left font-semibold"
        >
          {question}
          <ChevronDown
            className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
            size={20}
          />
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="pb-5 text-gray-600"
            >
              {answer}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    )
  }

  // মূল JSX
  return (
    <main className="min-h-screen bg-white text-gray-900 antialiased font-sans">
      
      {/* ----------------------------------- */}
      {/* 1. NAVBAR (Upgraded & Responsive) */}
      {/* ----------------------------------- */}
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <a href="/" className="text-2xl font-extrabold text-indigo-600 flex items-center gap-2">
              <Zap size={24} />
              SkillSwap
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-6">
              <a href="/matches" className="text-gray-700 hover:text-indigo-600 transition text-sm font-medium">Matches</a>
              <a href="/features" className="text-gray-700 hover:text-indigo-600 transition text-sm font-medium">Features</a>
              <a href="/pricing" className="text-gray-700 hover:text-indigo-600 transition text-sm font-medium">Pricing</a>
              <a href="/about" className="text-gray-700 hover:text-indigo-600 transition text-sm font-medium">About</a>
            </div>

            {/* Auth Buttons (Desktop) */}
            <div className="hidden md:flex items-center gap-4">
              {user ? (
                <a href="/dashboard" className="px-5 py-2 bg-indigo-600 text-white rounded-full text-sm font-semibold hover:bg-indigo-700 transition shadow-sm hover:shadow-md">
                  Dashboard
                </a>
              ) : (
                <>
                  <a href="/auth/login" className="text-gray-700 hover:text-indigo-600 text-sm font-medium">Sign in</a>
                  <a href="/auth/signup" className="px-5 py-2 bg-indigo-600 text-white rounded-full text-sm font-semibold hover:bg-indigo-700 transition shadow-sm hover:shadow-md">
                    Get Started
                  </a>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMobileMenuOpen(true)}>
                <Menu className="text-gray-800" />
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Menu (Animated) */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed inset-0 z-50 bg-white p-6 md:hidden"
            >
              <div className="flex justify-between items-center">
                <a href="/" className="text-2xl font-extrabold text-indigo-600 flex items-center gap-2">
                  <Zap size={24} />
                  SkillSwap
                </a>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="text-gray-800" />
                </button>
              </div>
              <div className="mt-12 flex flex-col gap-6">
                <a href="/matches" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Matches</a>
                <a href="/features" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
                <a href="/pricing" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
                <a href="/about" className="text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>About</a>
                <hr className="border-gray-200" />
                {user ? (
                  <a href="/dashboard" className="px-6 py-3 bg-indigo-600 text-white rounded-full font-semibold text-center" onClick={() => setIsMobileMenuOpen(false)}>
                    Go to Dashboard
                  </a>
                ) : (
                  <>
                    <a href="/auth/login" className="px-6 py-3 border border-gray-200 rounded-full text-gray-700 text-center" onClick={() => setIsMobileMenuOpen(false)}>
                      Sign in
                    </a>
                    <a href="/auth/signup" className="px-6 py-3 bg-indigo-600 text-white rounded-full font-semibold text-center" onClick={() => setIsMobileMenuOpen(false)}>
                      Get Started
                    </a>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ----------------------------------- */}
      {/* 2. HERO (Upgraded Visuals) */}
      {/* ----------------------------------- */}
      <header className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Hero Left: Content */}
          <motion.div
            variants={fadeIn("up")}
            initial="hidden"
            animate="visible"
          >
            <span className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold tracking-wide">
              Peer Learning Platform
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
              Learn fast. Teach confidently. Grow together.
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-lg">
              SkillSwap connects learners and teachers in a global peer-to-peer network. Share your expertise, learn new skills, and collaborate on real-world growth.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              {user ? (
                <a href="/dashboard" className="px-8 py-3 bg-indigo-600 text-white rounded-full font-semibold text-base hover:bg-indigo-700 transition shadow-lg hover:shadow-indigo-300">
                  Go to Dashboard
                </a>
              ) : (
                <>
                  <a href="/auth/signup" className="px-8 py-3 bg-indigo-600 text-white rounded-full font-semibold text-base hover:bg-indigo-700 transition shadow-lg hover:shadow-indigo-300">
                    Get Started Free
                  </a>
                  <a href="/features" className="px-8 py-3 rounded-full font-semibold text-base text-gray-700 hover:bg-gray-50 transition">
                    Learn More
                  </a>
                </>
              )}
            </div>
          </motion.div>

          {/* Hero Right: Animated Visual */}
          <motion.div
            variants={fadeIn("left", 0.8)}
            initial="hidden"
            animate="visible"
            className="hidden lg:block relative"
          >
            <div className="relative w-full max-w-lg mx-auto">
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-indigo-100 rounded-full opacity-50 animate-blob"></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-100 rounded-full opacity-50 animate-blob animation-delay-2000"></div>
              <div className="relative bg-white p-8 rounded-2xl border border-gray-100 shadow-xl">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: Code, title: "Development", bg: "bg-blue-100", text: "text-blue-700" }, 
                    { icon: Palette, title: "Design", bg: "bg-pink-100", text: "text-pink-700" },
                    { icon: Mic, title: "Marketing", bg: "bg-green-100", text: "text-green-700" },
                    { icon: Presentation, title: "Business", bg: "bg-indigo-100", text: "text-indigo-700" },
                  ].map((item) => (
                    <motion.div
                      key={item.title}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-md border border-gray-50"
                    >
                      <div className={`p-3 rounded-full ${item.bg} ${item.text}`}>
                        <item.icon size={20} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-gray-50 rounded-lg text-center">
                  <h5 className="font-semibold">Find Your Mentor Today</h5>
                  <p className="text-sm text-gray-600 mt-1">Connect with experts in 100+ skills.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </header>
      
      {/* ----------------------------------- */}
      {/* 3. SOCIAL PROOF (New Section) */}
      {/* ----------------------------------- */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-gray-500 tracking-wider">
            TRUSTED BY FORWARD-THINKING TEAMS AT
          </p>
          <motion.div 
            variants={staggerContainer(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-y-8 gap-x-12"
          >
            {[...Array(6)].map((_, i) => (
              <motion.div variants={fadeIn("up")} key={i} className="flex justify-center">
                <img
                  className="h-8 w-auto grayscale opacity-60 hover:opacity-100 transition"
                  src={`https://placehold.co/160x40/f0f0f0/a0a0a0?text=Logo${i+1}`}
                  alt={`Placeholder Logo ${i+1}`}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ----------------------------------- */}
      {/* 4. HOW IT WORKS (New Section) */}
      {/* ----------------------------------- */}
      <section className="py-20 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn("up")}
            className="text-center"
          >
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              How SkillSwap Works
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Get started in just three simple steps. Find a peer, schedule a session, and start growing.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerContainer()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-16 grid md:grid-cols-3 gap-12 relative"
          >
            {/* Step 1 */}
            <motion.div variants={fadeIn("up")} className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
                <UserPlus size={32} />
              </div>
              <h3 className="mt-5 text-xl font-semibold">1. Create Your Profile</h3>
              <p className="mt-2 text-gray-600">
                Sign up and list the skills you want to learn and the skills you can teach.
              </p>
            </motion.div>
            
            {/* Step 2 */}
            <motion.div variants={fadeIn("up")} className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
                <Search size={32} />
              </div>
              <h3 className="mt-5 text-xl font-semibold">2. Find Your Match</h3>
              <p className="mt-2 text-gray-600">
                Our smart algorithm suggests the best peers for you. Browse profiles and send requests.
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div variants={fadeIn("up")} className="text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto">
                <Calendar size={32} />
              </div>
              <h3 className="mt-5 text-xl font-semibold">3. Connect & Learn</h3>
              <p className="mt-2 text-gray-600">
                Use our built-in chat and scheduler to book a session. Learn 1-on-1 and track your progress.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ----------------------------------- */}
      {/* 5. FEATURES (Upgraded) */}
      {/* ----------------------------------- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn("up")}
          >
            <h2 className="text-3xl font-extrabold sm:text-4xl">Powerful features for every learner</h2>
            <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">Everything you need to teach or learn effectively, all in one platform.</p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid md:grid-cols-3 gap-8 mt-16"
          >
            {[
              [Search, "AI Smart Matching", "Our algorithm finds the perfect peers for your specific learning and teaching goals."],
              [Calendar, "Flexible Scheduling", "Learn when it fits your routine. Our integrated calendar syncs with yours."],
              [MessageCircle, "Real-Time Chat", "Stay connected with your mentors and peers before and after your sessions."],
              [BarChart, "Progress Tracking", "Visualize your skill growth over time with our intuitive progress dashboard."],
              [Shield, "Privacy Control", "You are in control. Manage your visibility, session availability, and public info."],
              [Library, "Skill Library", "Access a vast library of shared knowledge, materials, and resources from top mentors."],
            ].map(([Icon, title, desc]) => (
              <motion.div
                key={title}
                variants={fadeIn("up")}
                whileHover={{ y: -5, boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)" }}
                className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100 text-left"
              >
                <div className="p-3 w-max bg-indigo-100 text-indigo-600 rounded-lg">
                  <Icon size={24} />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="text-gray-600 mt-2 text-sm">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ----------------------------------- */}
      {/* 6. SKILL CATEGORIES (New Section) */}
      {/* ----------------------------------- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn("up")}
            className="text-center"
          >
            <h2 className="text-3xl font-extrabold sm:text-4xl">Explore Popular Skills</h2>
            <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">Find peers in hundreds of skills, from programming to painting.</p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer(0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-5 mt-12"
          >
            {[
              { icon: Code, name: "Development" },
              { icon: Palette, name: "Design" },
              { icon: Mic, name: "Marketing" },
              { icon: Presentation, name: "Business" },
              { icon: Brain, name: "AI & Data" },
              { icon: Heart, name: "Health & Wellness" },
              { icon: Globe, name: "Languages" },
              { icon: Briefcase, name: "Career Growth" },
              { icon: Target, name: "Productivity" },
              { icon: Settings, name: "Engineering" },
            ].map((skill) => (
              <motion.div
                key={skill.name}
                variants={fadeIn("up")}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="p-2 bg-gray-100 text-indigo-600 rounded-md">
                  <skill.icon size={20} />
                </div>
                <span className="font-semibold text-sm">{skill.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ----------------------------------- */}
      {/* 7. TESTIMONIALS (New Section) */}
      {/* ----------------------------------- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn("up")}
            className="text-center"
          >
            <h2 className="text-3xl font-extrabold sm:text-4xl">What Our Members Say</h2>
            <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">See how SkillSwap is helping people accelerate their learning.</p>
          </motion.div>

          <motion.div 
            variants={staggerContainer()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid md:grid-cols-3 gap-8 mt-16"
          >
            {[
              { name: "Sarah L.", role: "Frontend Developer", quote: "SkillSwap helped me find a mentor for React Native in 24 hours. I went from zero to building my first app in just 6 weeks. Incredible platform!", image: "https://placehold.co/100x100/E2E8F0/4A5568?text=SL" },
              { name: "David K.", role: "Marketing Manager", quote: "As a teacher, it's so fulfilling. I shared my SEO knowledge and in return, learned Python for data analysis. It's a true win-win.", image: "https://placehold.co/100x100/E2E8F0/4A5568?text=DK" },
              { name: "Mei C.", role: "UX Designer", quote: "I was stuck in a creative rut. Connecting with a 3D artist on SkillSwap opened up a whole new world of design for me. The community is so supportive.", image: "https://placehold.co/100x100/E2E8F0/4A5568?text=MC" },
            ].map((t) => (
              <motion.div 
                key={t.name} 
                variants={fadeIn("up")}
                className="p-8 bg-gray-50 rounded-2xl border border-gray-100"
              >
                <div className="flex text-yellow-500">
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                  <Star size={18} fill="currentColor" />
                </div>
                <blockquote className="mt-4 text-gray-700 italic">"{t.quote}"</blockquote>
                <div className="flex items-center mt-6">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full" />
                  <div className="ml-4">
                    <h4 className="font-semibold">{t.name}</h4>
                    <p className="text-sm text-gray-600">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ----------------------------------- */}
      {/* 8. PRICING (New Section) */}
      {/* ----------------------------------- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn("up")}
            className="text-center"
          >
            <h2 className="text-3xl font-extrabold sm:text-4xl">Simple, Transparent Pricing</h2>
            <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">Choose the plan that's right for your learning journey.</p>
          </motion.div>

          <motion.div 
            variants={staggerContainer()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid lg:grid-cols-2 gap-8 mt-16 max-w-4xl mx-auto"
          >
            {/* Plan 1: Free */}
            <motion.div 
              variants={fadeIn("up")}
              className="p-8 bg-white rounded-2xl shadow-lg border border-gray-100 flex flex-col"
            >
              <h3 className="text-lg font-semibold text-indigo-600">Community</h3>
              <p className="mt-2 text-4xl font-bold">$0<span className="text-lg font-normal text-gray-600">/month</span></p>
              <p className="mt-3 text-gray-600 text-sm">Best for casual learners and exploring the platform.</p>
              <ul className="mt-6 space-y-3">
                {[
                  "Find 5 new matches per month",
                  "Basic profile",
                  "Community support"
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle size={18} className="text-green-500" />
                    <span className="text-gray-700">{f}</span>
                  </li>
                ))}
              </ul>
              <a href="/auth/signup" className="mt-auto pt-4">
                <span className="block w-full text-center px-6 py-3 border border-gray-300 rounded-full text-gray-700 font-semibold hover:bg-gray-50 transition">
                  Get Started
                </span>
              </a>
            </motion.div>

            {/* Plan 2: Pro */}
            <motion.div 
              variants={fadeIn("up")}
              className="p-8 bg-white rounded-2xl shadow-lg border border-indigo-500 relative flex flex-col"
            >
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-indigo-600 text-white text-xs font-semibold rounded-full">MOST POPULAR</span>
              <h3 className="text-lg font-semibold text-indigo-600">Pro</h3>
              <p className="mt-2 text-4xl font-bold">$12<span className="text-lg font-normal text-gray-600">/month</span></p>
              <p className="mt-3 text-gray-600 text-sm">For serious learners who want to accelerate their growth.</p>
              <ul className="mt-6 space-y-3">
                {[
                  "Unlimited new matches",
                  "Verified 'Pro' badge",
                  "Advanced progress tracking",
                  "Priority support"
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle size={18} className="text-green-500" />
                    <span className="text-gray-700">{f}</span>
                  </li>
                ))}
              </ul>
              <a href="/auth/signup" className="mt-auto pt-4">
                <span className="block w-full text-center px-6 py-3 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition">
                  Start Your Free Trial
                </span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ----------------------------------- */}
      {/* 9. FAQ (New Section) */}
      {/* ----------------------------------- */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn("up")}
            className="text-center"
          >
            <h2 className="text-3xl font-extrabold sm:text-4xl">Frequently Asked Questions</h2>
            <p className="text-gray-600 mt-4 text-lg">Have questions? We've got answers. If you can't find it here, contact us.</p>
          </motion.div>
          <motion.div 
            variants={staggerContainer(0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-12"
          >
            <FAQItem
              question="How does the 'skill swap' work?"
              answer="It's simple! You teach a skill you're an expert in, and in return, you learn a skill from someone else. For example, you teach 'React' for 1 hour, and your peer teaches you 'Figma' for 1 hour. It's a direct, 1-to-1 exchange of time and knowledge."
            />
            <FAQItem
              question="Is SkillSwap free to use?"
              answer="Yes, our Community plan is completely free and allows you to find matches and learn. We also offer a Pro plan with advanced features like unlimited matches and verified badges for a small monthly fee."
            />
            <FAQItem
              question="How do you verify a teacher's skill?"
              answer="Teachers can earn 'Verified Badges' by completing assessments, linking their professional profiles (like LinkedIn or GitHub), and receiving positive reviews from their learners."
            />
            <FAQItem
              question="What if I have a bad experience with a peer?"
              answer="We take community safety seriously. All users can report and block any peer. Our support team reviews all reports, and we have a zero-tolerance policy for harassment or misconduct."
            />
          </motion.div>
        </div>
      </section>

      {/* ----------------------------------- */}
      {/* 10. CTA (Upgraded) */}
      {/* ----------------------------------- */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-indigo-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeIn("up")}
          >
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Ready to Start Your Learning Journey?
            </h2>
            <p className="text-indigo-200 mt-4 text-lg">
              Join thousands of learners and experts already connecting, sharing, and growing on SkillSwap.
            </p>
            <a
              href="/auth/signup"
              className="mt-8 inline-block px-10 py-4 bg-white text-indigo-600 rounded-full font-semibold text-base hover:bg-gray-100 transition shadow-lg"
            >
              Join Now for Free
            </a>
          </motion.div>
        </div>
      </section>

      {/* ----------------------------------- */}
      {/* 11. FOOTER (Upgraded) */}
      {/* ----------------------------------- */}
      <footer className="bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
            
            {/* Column 1: Brand & Social */}
            <div className="col-span-2 lg:col-span-2">
              <a href="/" className="text-2xl font-extrabold text-indigo-600 flex items-center gap-2">
                <Zap size={24} />
                SkillSwap
              </a>
              <p className="mt-3 text-gray-600 max-w-xs">
                Learn fast, teach confidently, and grow together on a global peer-to-peer network.
              </p>
              <div className="flex gap-4 mt-6">
                <a href="#" className="text-gray-400 hover:text-gray-600"><Twitter size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-gray-600"><Github size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-gray-600"><Linkedin size={20} /></a>
              </div>
            </div>

            {/* Column 2: Product */}
            <div>
              <h4 className="font-semibold text-gray-900">Product</h4>
              <ul className="mt-4 space-y-3">
                <li><a href="/features" className="text-gray-600 hover:text-indigo-600 text-sm">Features</a></li>
                <li><a href="/pricing" className="text-gray-600 hover:text-indigo-600 text-sm">Pricing</a></li>
                <li><a href="/matches" className="text-gray-600 hover:text-indigo-600 text-sm">Find Matches</a></li>
                <li><a href="/faq" className="text-gray-600 hover:text-indigo-600 text-sm">FAQ</a></li>
              </ul>
            </div>

            {/* Column 3: Company */}
            <div>
              <h4 className="font-semibold text-gray-900">Company</h4>
              <ul className="mt-4 space-y-3">
                <li><a href="/about" className="text-gray-600 hover:text-indigo-600 text-sm">About Us</a></li>
                <li><a href="/careers" className="text-gray-600 hover:text-indigo-600 text-sm">Careers</a></li>
                <li><a href="/blog" className="text-gray-600 hover:text-indigo-600 text-sm">Blog</a></li>
                <li><a href="/contact" className="text-gray-600 hover:text-indigo-600 text-sm">Contact</a></li>
              </ul>
            </div>

            {/* Column 4: Legal */}
            <div>
              <h4 className="font-semibold text-gray-900">Legal</h4>
              <ul className="mt-4 space-y-3">
                <li><a href="/privacy" className="text-gray-600 hover:text-indigo-600 text-sm">Privacy Policy</a></li>
                <li><a href="/terms" className="text-gray-600 hover:text-indigo-600 text-sm">Terms of Service</a></li>
                <li><a href="/community" className="text-gray-600 hover:text-indigo-600 text-sm">Community Guidelines</a></li>
              </ul>
            </div>
            
          </div>
          
          <div className="mt-12 border-t border-gray-100 pt-8 text-center">
            <p className="text-sm text-gray-600">© {new Date().getFullYear()} SkillSwap, Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

