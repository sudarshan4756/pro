"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, Terminal, Shield, Cpu, RefreshCw, Smartphone, 
  Database, Zap, Play, CheckCircle, ArrowRight, ChevronDown, 
  Code2, Users, Layers, Award, FileSpreadsheet, Lock
} from 'lucide-react';
import { Button } from '@forge/ui';

// Mock FAQ Data
const FAQS = [
  {
    q: "How does Forge AI generate both web and mobile apps from one prompt?",
    a: "Forge AI utilizes a hierarchical Multi-Agent Orchestration network. When you enter a prompt, the Planner Agent constructs a unified system architecture schema. The Frontend Agent writes Next.js code, the Mobile Agent parses the schema to construct an Expo/React Native app, and the Backend Agent sets up Express.js APIs and DB schemas simultaneously."
  },
  {
    q: "Can I export the source code or host it myself?",
    a: "Absolutely! You get full ownership. You can download the complete project as a standard ZIP file, deploy it directly to Vercel/Railway/AWS with one click, or export it to your own GitHub, GitLab, or Bitbucket repository."
  },
  {
    q: "Is the generated database schema production-ready?",
    a: "Yes. Forge AI doesn't write flat files; it generates optimized PostgreSQL/Prisma schemas with fully structured models, foreign keys, migrations, relations, indexes, and optional MongoDB models where documents make more sense."
  },
  {
    q: "Does the billing support scaling?",
    a: "Yes, our SaaS billing is powered by Stripe. You can start on the Free tier, upgrade to Pro/Team for team collaboration, or scale to the Enterprise tier for unlimited concurrent agent runtimes and dedicated VM sandboxes."
  }
];

// Mock Testimonial Data
const TESTIMONIALS = [
  {
    name: "Alex Rivera",
    role: "Founder, SaaSFlow",
    text: "Forge AI generated 85% of our MVP in 4 minutes. The code is modular, well-typed in TS, and deployed instantly to Railway.",
    avatar: "AR"
  },
  {
    name: "Meera Nair",
    role: "VP of Product, FinTech Labs",
    text: "The multi-agent debugging system is insane. It detected a TypeScript dependency conflict, ran tests, and resolved it on its own.",
    avatar: "MN"
  },
  {
    name: "Liam Foster",
    role: "Independent Indie Hacker",
    text: "I built a mobile delivery app and web admin panel in a single prompt. The QR code generation made mobile testing so easy.",
    avatar: "LF"
  }
];

export default function LandingPage() {
  const [promptInput, setPromptInput] = useState("");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [demoState, setDemoState] = useState<'idle' | 'typing' | 'running' | 'done'>('idle');
  const [demoProgress, setDemoProgress] = useState<string[]>([]);
  const [demoStep, setDemoStep] = useState(0);

  // Automated prompt typing demo
  const samplePrompt = "Create a modern real estate marketplace with a Postgres database, Auth, Stripe billing, and a mobile agent app";
  
  useEffect(() => {
    if (demoState === 'idle') {
      const timer = setTimeout(() => {
        setDemoState('typing');
      }, 1500);
      return () => clearTimeout(timer);
    }
    
    if (demoState === 'typing') {
      let index = 0;
      const interval = setInterval(() => {
        setPromptInput(samplePrompt.slice(0, index + 1));
        index++;
        if (index >= samplePrompt.length) {
          clearInterval(interval);
          setTimeout(() => {
            setDemoState('running');
          }, 1000);
        }
      }, 45);
      return () => clearInterval(interval);
    }

    if (demoState === 'running') {
      const steps = [
        "🧠 Planner Agent: Creating system architecture and pages definition...",
        "🎨 UI Designer: Establishing color palette and component tokens...",
        "💻 Frontend Agent: Writing Next.js landing pages & dynamic dashboard layout...",
        "🗄️ Database Agent: Synthesizing PostgreSQL tables and Prisma migration files...",
        "🔌 Backend Agent: Scripting Express APIs, JWT authentication endpoints...",
        "📱 Mobile Agent: Scaffolding React Native / Expo screens...",
        "⚙️ DevOps Agent: Compiling docker-compose and testing build configurations...",
        "🚀 Deployment Agent: Pushing repository to GitHub & generating deployment URL..."
      ];

      if (demoStep < steps.length) {
        const timer = setTimeout(() => {
          setDemoProgress(prev => [...prev, steps[demoStep]]);
          setDemoStep(prev => prev + 1);
        }, 1200);
        return () => clearTimeout(timer);
      } else {
        setTimeout(() => {
          setDemoState('done');
        }, 1000);
      }
    }
  }, [demoState, demoStep]);

  const resetDemo = () => {
    setPromptInput("");
    setDemoProgress([]);
    setDemoStep(0);
    setDemoState('idle');
  };

  return (
    <div className="relative min-h-screen bg-[#060608] grid-bg overflow-hidden text-slate-100">
      {/* Decorative Glow Spots */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[45%] h-[45%] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none" />

      {/* HEADER NAVBAR */}
      <header className="relative z-10 max-w-7xl mx-auto px-6 py-4 flex items-center justify-between border-b border-white/5 bg-background/20 backdrop-blur-md">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
            FORGE <span className="text-indigo-400">AI</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center space-x-8 text-sm text-slate-300 font-medium">
          <a href="#features" className="hover:text-indigo-400 transition-colors">Features</a>
          <a href="#demo" className="hover:text-indigo-400 transition-colors">Interactive Demo</a>
          <a href="#pricing" className="hover:text-indigo-400 transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-indigo-400 transition-colors">FAQ</a>
        </nav>

        <div className="flex items-center space-x-4">
          <Link href="/auth">
            <button className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
              Sign In
            </button>
          </Link>
          <Link href="/dashboard">
            <Button variant="glow" size="sm">
              Launch Console
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </Link>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 text-xs text-indigo-400 mb-6 font-medium tracking-wide">
            <Zap className="w-3 h-3 text-indigo-400 animate-pulse" />
            <span>Next Generation Autonomous Web & Mobile Generator</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
            From Raw Prompt to <br />
            <span className="text-gradient">Production-Ready App</span>
          </h1>

          <p className="text-base md:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            Forge AI coordinates a network of autonomous agents to plan schemas, design UX/UI, generate express backends, assemble Expo apps, test codebase errors, and deploy.
          </p>

          {/* Quick CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/dashboard">
              <Button variant="glow" size="lg" className="w-full sm:w-auto text-base">
                Start Building Free
                <Sparkles className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <a href="#demo">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-base bg-white/5 border-white/10 hover:bg-white/10">
                Watch Agents Work
                <Play className="w-4 h-4 ml-2 text-indigo-400" />
              </Button>
            </a>
          </div>
        </motion.div>

        {/* INTERACTIVE PROMPT SCREEN DEMO */}
        <div id="demo" className="max-w-4xl mx-auto bg-slate-950/70 border border-white/10 rounded-xl shadow-2xl shadow-purple-500/5 p-6 text-left relative glass-panel">
          <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs text-slate-500 font-mono ml-4">forge-agent-orchestrator.log</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-indigo-400 font-mono flex items-center bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                <RefreshCw className="w-2.5 h-2.5 mr-1 animate-spin" />
                Orchestrating...
              </span>
            </div>
          </div>

          <div className="mb-4">
            <label className="text-xs text-slate-400 font-mono block mb-1">ENTER PROJECT PROMPT:</label>
            <div className="relative">
              <input
                type="text"
                readOnly
                value={promptInput}
                className="w-full bg-black/60 border border-white/10 rounded-lg px-4 py-3 text-sm text-slate-200 font-mono focus:outline-none"
                placeholder="Describe your application..."
              />
              <Sparkles className="absolute right-3.5 top-3.5 w-4 h-4 text-purple-400" />
            </div>
          </div>

          <div className="bg-black/80 rounded-lg p-4 h-64 overflow-y-auto font-mono text-xs text-slate-300 space-y-2 border border-white/5 scrollbar">
            {demoProgress.map((prog, idx) => (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                key={idx}
                className="flex items-start space-x-2"
              >
                <span className="text-indigo-400 font-bold">&gt;</span>
                <span>{prog}</span>
              </motion.div>
            ))}

            {demoState === 'running' && (
              <div className="animate-pulse flex space-x-1 items-center text-slate-500 mt-2">
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full" />
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full" />
                <span className="w-1.5 h-1.5 bg-slate-500 rounded-full" />
              </div>
            )}

            {demoState === 'done' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg"
              >
                <div className="flex items-center space-x-2 text-emerald-400 mb-2 font-bold">
                  <CheckCircle className="w-4 h-4" />
                  <span>Build Successful! Deployment live in 4.2 seconds.</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded text-[10px]">
                    Live URL: https://realestate-demo.forge.ai
                  </span>
                  <span className="bg-slate-800 text-slate-300 border border-white/10 px-2 py-0.5 rounded text-[10px] cursor-pointer hover:bg-slate-700" onClick={resetDemo}>
                    Click to Reset Demo
                  </span>
                </div>
              </motion.div>
            )}

            {demoState === 'idle' && (
              <span className="text-slate-500">Waiting for trigger input...</span>
            )}
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES / FEATURES GRID */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-6 py-24 border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Autonomous Software Engine
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base">
            No partial snippets or configuration hassles. Forge AI creates clean, type-safe architecture schemas and writes production-ready repositories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-slate-950/40 border border-white/5 p-6 rounded-xl hover:border-indigo-500/30 transition-all duration-300 group">
            <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-4 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold mb-2">1. Architect Planner</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Plans pages, database entity relationship diagrams, Rest/GraphQL API specifications, and writes layout structures.
            </p>
          </div>

          <div className="bg-slate-950/40 border border-white/5 p-6 rounded-xl hover:border-purple-500/30 transition-all duration-300 group">
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
              <Code2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold mb-2">2. Premium UI & Frontend</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Assembles Next.js pages utilizing Tailwind CSS, Framer Motion animations, state management (Zustand), and React Query.
            </p>
          </div>

          <div className="bg-slate-950/40 border border-white/5 p-6 rounded-xl hover:border-pink-500/30 transition-all duration-300 group">
            <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center mb-4 text-pink-400 group-hover:bg-pink-500 group-hover:text-white transition-all">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold mb-2">3. Backend & DB Schema</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Generates Express APIs with complete schema validations, JWT tokens, secure cookie support, and PostgreSQL tables.
            </p>
          </div>

          <div className="bg-slate-950/40 border border-white/5 p-6 rounded-xl hover:border-amber-500/30 transition-all duration-300 group">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center mb-4 text-amber-400 group-hover:bg-amber-500 group-hover:text-white transition-all">
              <Smartphone className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold mb-2">4. React Native App</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Synthesizes an equivalent mobile client in React Native/Expo, mapping API payloads and rendering custom mobile navigations.
            </p>
          </div>
        </div>
      </section>

      {/* MOCK BILLING PRICING SECTION */}
      <section id="pricing" className="relative z-10 max-w-7xl mx-auto px-6 py-24 border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Flexible Subscription Billing
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
            Upgrade your capabilities with Stripe-managed team seats, deployment keys, and higher agent run credits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {/* FREE */}
          <div className="bg-slate-950/20 border border-white/5 p-6 rounded-xl flex flex-col justify-between hover:scale-[1.01] transition-transform">
            <div>
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wider block mb-2">Free Plan</span>
              <h3 className="text-3xl font-extrabold mb-4">$0 <span className="text-sm font-normal text-slate-500">/mo</span></h3>
              <p className="text-slate-400 text-xs mb-6">Test the generation capacity and build prototypes.</p>
              <ul className="text-xs space-y-3 mb-8 text-slate-300">
                <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 text-indigo-400 mr-2" /> 2 Active Projects</li>
                <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 text-indigo-400 mr-2" /> 50,000 Generation Tokens</li>
                <li className="flex items-center text-slate-500"><Lock className="w-3.5 h-3.5 text-slate-600 mr-2" /> Custom Domains</li>
                <li className="flex items-center text-slate-500"><Lock className="w-3.5 h-3.5 text-slate-600 mr-2" /> APK/IPA Builds</li>
              </ul>
            </div>
            <Link href="/dashboard" className="w-full">
              <Button variant="outline" className="w-full bg-white/5 border-white/10">Get Started</Button>
            </Link>
          </div>

          {/* PRO */}
          <div className="bg-slate-950/40 border border-indigo-500/20 p-6 rounded-xl flex flex-col justify-between relative hover:scale-[1.01] transition-transform shadow-lg shadow-indigo-500/5">
            <div className="absolute top-0 right-6 transform -translate-y-1/2 bg-indigo-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              POPULAR
            </div>
            <div>
              <span className="text-indigo-400 text-xs font-bold uppercase tracking-wider block mb-2">Pro Plan</span>
              <h3 className="text-3xl font-extrabold mb-4">$49 <span className="text-sm font-normal text-slate-500">/mo</span></h3>
              <p className="text-slate-400 text-xs mb-6">Perfect for solo indie developers and small builders.</p>
              <ul className="text-xs space-y-3 mb-8 text-slate-300">
                <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 text-indigo-400 mr-2" /> 20 Active Projects</li>
                <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 text-indigo-400 mr-2" /> 500,000 Generation Tokens</li>
                <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 text-indigo-400 mr-2" /> Custom Domains Supported</li>
                <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 text-indigo-400 mr-2" /> Export to GitHub & ZIP</li>
              </ul>
            </div>
            <Link href="/dashboard" className="w-full">
              <Button variant="glow" className="w-full">Upgrade to Pro</Button>
            </Link>
          </div>

          {/* TEAM */}
          <div className="bg-slate-950/20 border border-white/5 p-6 rounded-xl flex flex-col justify-between hover:scale-[1.01] transition-transform">
            <div>
              <span className="text-purple-400 text-xs font-bold uppercase tracking-wider block mb-2">Team Plan</span>
              <h3 className="text-3xl font-extrabold mb-4">$149 <span className="text-sm font-normal text-slate-500">/mo</span></h3>
              <p className="text-slate-400 text-xs mb-6">Collaborate on system blueprints and manage team API runs.</p>
              <ul className="text-xs space-y-3 mb-8 text-slate-300">
                <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 text-purple-400 mr-2" /> 100 Active Projects</li>
                <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 text-purple-400 mr-2" /> 2,000,000 Tokens</li>
                <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 text-purple-400 mr-2" /> 10 Team Seats & Role RBAC</li>
                <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 text-purple-400 mr-2" /> Mobile App QR & APK Builds</li>
              </ul>
            </div>
            <Link href="/dashboard" className="w-full">
              <Button variant="outline" className="w-full bg-white/5 border-white/10">Upgrade to Team</Button>
            </Link>
          </div>

          {/* ENTERPRISE */}
          <div className="bg-slate-950/20 border border-white/5 p-6 rounded-xl flex flex-col justify-between hover:scale-[1.01] transition-transform">
            <div>
              <span className="text-amber-400 text-xs font-bold uppercase tracking-wider block mb-2">Enterprise</span>
              <h3 className="text-3xl font-extrabold mb-4">Custom <span className="text-sm font-normal text-slate-500">pricing</span></h3>
              <p className="text-slate-400 text-xs mb-6">Dedicated deployment nodes and white-label generation pipelines.</p>
              <ul className="text-xs space-y-3 mb-8 text-slate-300">
                <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mr-2" /> Unlimited Projects</li>
                <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mr-2" /> Infinite Concurrent Agents</li>
                <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mr-2" /> Isolated Docker Build Clusters</li>
                <li className="flex items-center"><CheckCircle className="w-3.5 h-3.5 text-amber-400 mr-2" /> 24/7 Premium Architecture SLA</li>
              </ul>
            </div>
            <Link href="/dashboard" className="w-full">
              <Button variant="outline" className="w-full bg-white/5 border-white/10">Contact Sales</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL CAROUSEL */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 border-t border-white/5 bg-slate-950/20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold">What Engineering Teams Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="bg-black/40 border border-white/5 p-6 rounded-xl relative">
              <p className="text-slate-300 text-xs italic mb-6">"{t.text}"</p>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="text-xs font-bold">{t.name}</h4>
                  <span className="text-[10px] text-slate-500">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ SECTION Accordion */}
      <section id="faq" className="relative z-10 max-w-4xl mx-auto px-6 py-24 border-t border-white/5">
        <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="border border-white/5 rounded-lg bg-[#0a0a0f] overflow-hidden">
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full px-6 py-4 flex items-center justify-between text-left font-medium text-sm hover:bg-white/5 transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${activeFaq === idx ? 'transform rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {activeFaq === idx && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-4 text-xs text-slate-400 leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/5 bg-black/40 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="font-bold text-sm tracking-tight">FORGE AI</span>
          </div>

          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Forge AI Technologies Inc. All rights reserved. Built using standard monorepo guidelines.
          </p>

          <div className="flex items-center space-x-6 text-xs text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
