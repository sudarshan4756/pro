"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Sparkles, Layers, Cpu, Terminal, Settings, CreditCard, 
  Users, Key, FileCode2, Play, Download, Github, RefreshCw, 
  ExternalLink, LogOut, CheckCircle, Clock, XCircle, Search, 
  Plus, Eye, Smartphone, Layout, Database, Send, SendHorizontal, AlertCircle
} from 'lucide-react';
import { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, Input } from '@forge/ui';

// Custom templates for our interactive sandbox
const TEMPLATES = {
  food: {
    title: "FoodExpress Delivery App",
    pages: [
      { name: "Home Dashboard", path: "/index.html", content: `// FoodExpress Landing page\nimport React from 'react';\nexport default function Home() {\n  return (\n    <div className="bg-slate-900 text-white min-h-screen p-6">\n      <nav className="flex justify-between items-center mb-12">\n        <h1 className="text-2xl font-bold text-orange-500">FoodExpress</h1>\n        <button className="bg-orange-500 px-4 py-2 rounded">Cart (0)</button>\n      </nav>\n      <main className="text-center py-20">\n        <h2 className="text-5xl font-black mb-4">Craving delicious food?</h2>\n        <p className="text-slate-400 mb-8">Delivered from local restaurants to your door step in 20 minutes.</p>\n        <input className="px-4 py-2 bg-slate-800 border border-slate-700 rounded w-96 text-center" placeholder="Enter your delivery address..." />\n      </main>\n    </div>\n  );\n}` },
      { name: "Restaurant Details", path: "/restaurant.html", content: `// Restaurant lists\nexport default function Restaurant() {\n  return (\n    <div className="p-6 bg-slate-950 text-slate-100 min-h-screen">\n      <h2 className="text-3xl font-bold">Pizza Roma</h2>\n      <span className="text-xs text-orange-400">★ 4.8 Rating (200+ reviews)</span>\n      <div className="grid grid-cols-2 gap-4 mt-8">\n        <div className="border border-white/5 p-4 rounded bg-white/5">\n          <h4>Margherita Pizza</h4>\n          <p className="text-xs text-slate-400">$12.00</p>\n          <button className="bg-orange-500 px-2 py-1 text-xs rounded mt-2">Add to cart</button>\n        </div>\n      </div>\n    </div>\n  );\n}` }
    ],
    components: [
      { name: "CartButton.tsx", type: "button", content: `export default function CartButton() {\n  return <button className="bg-orange-500 font-bold px-4 py-2">Add Item</button>;\n}` }
    ],
    schema: `// Prisma PostgreSQL Schema\nmodel Restaurant {\n  id        String   @id @default(uuid())\n  name      String\n  rating    Float\n  createdAt DateTime @default(now())\n}`
  },
  portfolio: {
    title: "VividLens Portfolio",
    pages: [
      { name: "Home Gallery", path: "/index.html", content: `// VividLens Portfolio\nexport default function Gallery() {\n  return (\n    <div className="bg-zinc-950 text-zinc-100 min-h-screen p-8">\n      <header className="flex justify-between items-center mb-16">\n        <h1 className="text-xl font-bold font-mono">VIVIDLENS</h1>\n        <button className="text-xs hover:underline">Contact Work</button>\n      </header>\n      <div className="grid grid-cols-3 gap-4">\n        <div className="h-64 bg-zinc-800 animate-pulse rounded" />\n        <div className="h-64 bg-zinc-800 animate-pulse rounded" />\n        <div className="h-64 bg-zinc-800 animate-pulse rounded" />\n      </div>\n    </div>\n  );\n}` }
    ],
    components: [],
    schema: `// Schema\nmodel Artwork {\n  id          String   @id\n  imageUrl    String\n  title       String\n}`
  },
  default: {
    title: "Generated SaaS Dashboard",
    pages: [
      { name: "Overview", path: "/index.html", content: `// Standard SaaS dashboard\nimport React from 'react';\nexport default function Overview() {\n  return (\n    <div className="p-8 bg-slate-900 text-white min-h-screen">\n      <h1 className="text-3xl font-bold">Analytics Control</h1>\n      <div className="grid grid-cols-3 gap-6 mt-8">\n        <div className="bg-slate-800 p-6 rounded border border-slate-700">\n          <h3 className="text-slate-400 text-xs">Total Users</h3>\n          <p className="text-2xl font-bold mt-2">1,249</p>\n        </div>\n      </div>\n    </div>\n  );\n}` }
    ],
    components: [],
    schema: `// Default Schema\nmodel User {\n  id    String @id\n  email String @unique\n}`
  }
};

export default function Dashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'prompt' | 'projects' | 'deployments' | 'billing' | 'team' | 'keys'>('prompt');
  
  // User Profile Session
  const [user, setUser] = useState<{name: string, email: string, role: string} | null>(null);

  // States for Prompt Builder
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedModel, setSelectedModel] = useState("claude-3-5");
  const [generationLogs, setGenerationLogs] = useState<string[]>([]);
  const [sandboxTab, setSandboxTab] = useState<'preview' | 'code' | 'schema' | 'logs'>('preview');
  
  // Generated codebase representation
  const [activeProject, setActiveProject] = useState<any>(null);
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);

  // Projects list
  const [projects, setProjects] = useState<any[]>([
    { id: 'proj_1', title: 'School Portal Dashboard', status: 'completed', prompt: 'Create a portal to track student grades', createdAt: '2026-05-18' },
    { id: 'proj_2', title: 'FitSync Mobile Tracker', status: 'completed', prompt: 'Workout tracker Expo app', createdAt: '2026-05-19' },
  ]);

  // Deployments list
  const [deployments, setDeployments] = useState<any[]>([
    { id: 'dep_1', projectTitle: 'School Portal Dashboard', status: 'live', liveUrl: 'https://schoolportal-school.forge.ai', branch: 'main', createdAt: '2026-05-18' },
    { id: 'dep_2', projectTitle: 'FitSync Mobile Tracker', status: 'live', liveUrl: 'https://fitsync-tracker.forge.ai', branch: 'main', createdAt: '2026-05-19' },
  ]);

  // Team members
  const [teamMembers, setTeamMembers] = useState<any[]>([
    { email: 'founder@forge.ai', role: 'ADMIN', status: 'Active' },
    { email: 'designer@forge.ai', role: 'CREATOR', status: 'Active' }
  ]);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'ADMIN' | 'CREATOR' | 'MEMBER'>('MEMBER');

  // API keys
  const [apiKeys, setApiKeys] = useState<any[]>([
    { name: 'Production Client Key', value: 'sk-forge-9x2A••••••••••••s021', createdAt: '2026-05-20' }
  ]);
  const [newKeyName, setNewKeyName] = useState('');

  useEffect(() => {
    // Load local storage session info
    const storedUser = localStorage.getItem('forge_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      // Set a mock user if none exists
      const mockUser = { name: 'Demo Architect', email: 'architect@forge.ai', role: 'CREATOR' };
      localStorage.setItem('forge_user', JSON.stringify(mockUser));
      setUser(mockUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('forge_user');
    localStorage.removeItem('forge_token');
    localStorage.removeItem('forge_refresh_token');
    router.push('/');
  };

  // Mock Generation Action
  const triggerGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setGenerationLogs([]);
    setActiveProject(null);
    setSandboxTab('logs');

    const steps = [
      "🔄 Initializing multi-agent session...",
      "🧠 [Planner Agent] Parsing app idea & defining module routers...",
      "🎨 [UI Designer] Generating theme palettes & UI system tokens...",
      "💻 [Frontend Agent] Creating Next.js templates & routes...",
      "🗄️ [Database Agent] Building relational PostgreSQL schemas...",
      "🔌 [Backend Agent] Injecting Express CRUD controllers...",
      "📱 [Mobile Agent] Scaffold React Native pages...",
      "⚙️ [Testing Agent] Spawning Jest unit-test frameworks...",
      "🚀 [Deployment Agent] Assembling Docker environment configs...",
      "✅ Done! System compilation successful."
    ];

    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < steps.length) {
        setGenerationLogs(prev => [...prev, steps[stepIndex]]);
        stepIndex++;
      } else {
        clearInterval(interval);
        
        // Select custom template depending on prompt content
        let templateData = TEMPLATES.default;
        if (prompt.toLowerCase().includes('food') || prompt.toLowerCase().includes('delivery')) {
          templateData = TEMPLATES.food;
        } else if (prompt.toLowerCase().includes('portfolio') || prompt.toLowerCase().includes('photo')) {
          templateData = TEMPLATES.portfolio;
        }

        const projectTitle = templateData.title;

        setActiveProject({
          title: projectTitle,
          prompt: prompt,
          pages: templateData.pages,
          components: templateData.components,
          schema: templateData.schema,
          liveUrl: `https://${projectTitle.toLowerCase().replace(/ /g, '-')}.forge.ai`,
        });

        // Add to active projects
        const newProj = {
          id: `proj_${Date.now()}`,
          title: projectTitle,
          status: 'completed',
          prompt: prompt,
          createdAt: new Date().toISOString().split('T')[0]
        };
        setProjects(prev => [newProj, ...prev]);

        // Add to deployments
        const newDep = {
          id: `dep_${Date.now()}`,
          projectTitle: projectTitle,
          status: 'live',
          liveUrl: `https://${projectTitle.toLowerCase().replace(/ /g, '-')}.forge.ai`,
          branch: 'main',
          createdAt: new Date().toISOString().split('T')[0]
        };
        setDeployments(prev => [newDep, ...prev]);

        setIsGenerating(false);
        setSandboxTab('preview');
      }
    }, 900);
  };

  const createApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;
    const key = {
      name: newKeyName,
      value: `sk-forge-${Math.random().toString(36).substring(2, 10)}••••••••••••`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setApiKeys(prev => [...prev, key]);
    setNewKeyName('');
  };

  const inviteTeamMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setTeamMembers(prev => [...prev, { email: inviteEmail, role: inviteRole, status: 'Pending' }]);
    setInviteEmail('');
  };

  return (
    <div className="min-h-screen bg-[#070709] text-slate-100 flex flex-col md:flex-row">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-64 bg-black/60 border-b md:border-b-0 md:border-r border-white/5 flex flex-col justify-between shrink-0 p-5">
        <div>
          {/* Logo */}
          <div className="flex items-center space-x-2 mb-8">
            <div className="w-7 h-7 rounded bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-sm tracking-wide">FORGE CONSOLE</span>
          </div>

          {/* Nav List */}
          <nav className="space-y-1.5 text-xs font-mono">
            <button
              onClick={() => setActiveTab('prompt')}
              className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-lg transition-colors ${
                activeTab === 'prompt' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>AGENT BUILDER</span>
            </button>

            <button
              onClick={() => setActiveTab('projects')}
              className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-lg transition-colors ${
                activeTab === 'projects' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>PROJECTS</span>
            </button>

            <button
              onClick={() => setActiveTab('deployments')}
              className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-lg transition-colors ${
                activeTab === 'deployments' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Terminal className="w-4 h-4" />
              <span>DEPLOYMENTS</span>
            </button>

            <button
              onClick={() => setActiveTab('billing')}
              className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-lg transition-colors ${
                activeTab === 'billing' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>BILLING & LIMITS</span>
            </button>

            <button
              onClick={() => setActiveTab('team')}
              className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-lg transition-colors ${
                activeTab === 'team' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>TEAM ACCESS</span>
            </button>

            <button
              onClick={() => setActiveTab('keys')}
              className={`w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-lg transition-colors ${
                activeTab === 'keys' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Key className="w-4 h-4" />
              <span>API KEY CREDENTIALS</span>
            </button>
          </nav>
        </div>

        {/* User Card */}
        {user && (
          <div className="border-t border-white/5 pt-4 mt-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center font-bold text-xs uppercase text-white">
                {user.name.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <h4 className="text-xs font-bold truncate">{user.name}</h4>
                <div className="flex items-center space-x-1">
                  <Badge variant="purple" className="text-[8px] px-1 py-0 border-purple-500/10 uppercase">
                    {user.role}
                  </Badge>
                </div>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-2 px-2 py-1.5 rounded text-[10px] font-mono text-slate-500 hover:text-white hover:bg-red-950/20 hover:text-red-400 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>SIGN OUT</span>
            </button>
          </div>
        )}
      </aside>

      {/* MAIN VIEW CONTENT CONTAINER */}
      <main className="flex-1 flex flex-col min-h-0 bg-[#08080b]">
        
        {/* TOP BAR STATUS */}
        <header className="border-b border-white/5 py-4 px-6 flex justify-between items-center bg-black/20 shrink-0">
          <div className="flex items-center space-x-3">
            <h2 className="text-sm font-mono font-bold capitalize">
              {activeTab === 'prompt' ? 'AI AGENT CONSOLE' : activeTab}
            </h2>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] text-slate-500 font-mono">SANDBOX CLUSTER: ACTIVE</span>
          </div>

          <div className="flex items-center space-x-2">
            <div className="bg-slate-900 border border-white/5 px-2.5 py-1 rounded text-[10px] font-mono flex items-center">
              <span className="text-slate-500 mr-1.5">PLAN:</span>
              <span className="text-indigo-400 font-bold">PRO DEVELOPER</span>
            </div>
          </div>
        </header>

        {/* DYNAMIC SCROLL CONTAINER */}
        <div className="flex-1 overflow-y-auto p-6 min-h-0">
          
          {/* TAB 1: AI AGENT BUILDER (THE MAIN AI GENERATOR PROMPT INTERFACE) */}
          {activeTab === 'prompt' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full items-stretch">
              
              {/* Prompt controls */}
              <div className="lg:col-span-4 flex flex-col space-y-4">
                <Card className="border-white/5 bg-slate-950/30">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-mono font-bold">PROMPT AN IDEA</CardTitle>
                    <CardDescription className="text-[10px]">
                      Describe a landing page, SaaS backend, database schema, or mobile Expo layout.
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <form onSubmit={triggerGenerate} className="space-y-3">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-mono">CHOOSE LLM ENGINE</label>
                        <select 
                          value={selectedModel}
                          onChange={e => setSelectedModel(e.target.value)}
                          className="w-full bg-black/60 border border-white/10 rounded-md p-2 text-xs font-mono text-slate-300 focus:outline-none"
                        >
                          <option value="claude-3-5">Claude 3.5 Sonnet (Recommended)</option>
                          <option value="gpt-4o">GPT-4o Enterprise</option>
                          <option value="gemini-1-5">Gemini 1.5 Pro Edge</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-mono">NATURAL LANGUAGE PROMPT</label>
                        <textarea
                          required
                          value={prompt}
                          onChange={e => setPrompt(e.target.value)}
                          placeholder="e.g., Create a food delivery web app with order tracking, Stripe checkouts, and a driver login portal..."
                          className="w-full bg-black/60 border border-white/10 rounded-md p-3 text-xs font-mono text-slate-200 h-28 resize-none focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <Button variant="glow" type="submit" loading={isGenerating} className="w-full text-xs font-mono">
                        RUN GENERATION PIPELINE
                        <SendHorizontal className="w-3.5 h-3.5 ml-2" />
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Templates Helper Quick Clicks */}
                <Card className="border-white/5 bg-slate-950/30">
                  <CardHeader className="py-3">
                    <CardTitle className="text-[10px] text-slate-400 font-mono">QUICKSTART BLUEPRINTS</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <button 
                      onClick={() => setPrompt("Create a food delivery mobile app with cart checkout")}
                      className="w-full text-left p-2 rounded bg-black/40 border border-white/5 hover:border-indigo-500/30 text-xs font-mono flex items-center justify-between"
                    >
                      <span>🍔 Food Delivery App</span>
                      <ArrowRight className="w-3 h-3 text-indigo-400" />
                    </button>
                    <button 
                      onClick={() => setPrompt("Build a designer photography portfolio website with art cards")}
                      className="w-full text-left p-2 rounded bg-black/40 border border-white/5 hover:border-indigo-500/30 text-xs font-mono flex items-center justify-between"
                    >
                      <span>📷 Photography Portfolio</span>
                      <ArrowRight className="w-3 h-3 text-indigo-400" />
                    </button>
                  </CardContent>
                </Card>
              </div>

              {/* Real-time Sandbox Display */}
              <div className="lg:col-span-8 flex flex-col bg-slate-950/40 border border-white/5 rounded-xl overflow-hidden min-h-[500px]">
                
                {/* Tabs selection */}
                <div className="flex border-b border-white/5 bg-black/40 items-center justify-between px-4 shrink-0">
                  <div className="flex space-x-1 py-1.5">
                    <button
                      onClick={() => setSandboxTab('preview')}
                      className={`px-3 py-1 rounded text-xs font-mono ${sandboxTab === 'preview' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                      <Layout className="w-3.5 h-3.5 inline mr-1.5" />
                      LIVE PREVIEW
                    </button>
                    <button
                      onClick={() => setSandboxTab('code')}
                      className={`px-3 py-1 rounded text-xs font-mono ${sandboxTab === 'code' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                      <FileCode2 className="w-3.5 h-3.5 inline mr-1.5" />
                      SOURCE CODE
                    </button>
                    <button
                      onClick={() => setSandboxTab('schema')}
                      className={`px-3 py-1 rounded text-xs font-mono ${sandboxTab === 'schema' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                      <Database className="w-3.5 h-3.5 inline mr-1.5" />
                      DB SCHEMA
                    </button>
                    <button
                      onClick={() => setSandboxTab('logs')}
                      className={`px-3 py-1 rounded text-xs font-mono ${sandboxTab === 'logs' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                      <Terminal className="w-3.5 h-3.5 inline mr-1.5" />
                      AGENT BUILD LOGS
                    </button>
                  </div>

                  {activeProject && (
                    <div className="flex items-center space-x-2">
                      <a href={activeProject.liveUrl} target="_blank" rel="noopener noreferrer" className="text-[10px] text-slate-400 hover:text-indigo-400 flex items-center">
                        <ExternalLink className="w-3 h-3 mr-1" />
                        Live Demo
                      </a>
                      
                      {/* ZIP Download Script */}
                      <button 
                        onClick={() => {
                          alert("Generating code ZIP export package. Downloading 'forge-project-export.zip' shortly!");
                        }}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white px-2 py-1 rounded text-[10px] flex items-center font-mono"
                      >
                        <Download className="w-3 h-3 mr-1" />
                        ZIP
                      </button>
                    </div>
                  )}
                </div>

                {/* Tab content viewer */}
                <div className="flex-1 bg-black/20 p-4 overflow-auto min-h-0 flex flex-col">
                  {sandboxTab === 'preview' && (
                    <div className="flex-1 flex flex-col items-center justify-center border border-dashed border-white/5 rounded-lg h-full">
                      {activeProject ? (
                        <div className="w-full h-full flex flex-col bg-slate-900/60 rounded overflow-hidden shadow-inner">
                          {/* Mock Browser bar */}
                          <div className="bg-slate-950 p-2 flex items-center space-x-2 border-b border-white/5">
                            <div className="flex space-x-1">
                              <span className="w-2.5 h-2.5 bg-red-500/40 rounded-full" />
                              <span className="w-2.5 h-2.5 bg-yellow-500/40 rounded-full" />
                              <span className="w-2.5 h-2.5 bg-green-500/40 rounded-full" />
                            </div>
                            <div className="flex-1 bg-black/60 rounded px-3 py-0.5 text-[10px] font-mono text-slate-400 flex items-center justify-between">
                              <span>{activeProject.liveUrl}</span>
                              <RefreshCw className="w-2.5 h-2.5 text-slate-600" />
                            </div>
                          </div>
                          
                          {/* Live HTML/JS simulator rendering */}
                          <iframe 
                            title="Interactive Sandbox Preview"
                            srcDoc={`
                              <html>
                                <head>
                                  <script src="https://cdn.tailwindcss.com"></script>
                                  <style>
                                    body { background-color: #0b0b12; color: #f1f5f9; font-family: ui-sans-serif, system-ui; }
                                  </style>
                                </head>
                                <body>
                                  <div class="p-8">
                                    <div class="bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-lg p-3 text-xs mb-6 font-mono">
                                      ✨ Sandbox Simulation Mode
                                    </div>
                                    <h1 class="text-3xl font-black text-white mb-2">${activeProject.title}</h1>
                                    <p class="text-slate-400 text-xs mb-8">Prompt Idea: "${activeProject.prompt}"</p>
                                    
                                    <div class="mt-8 border border-white/10 p-6 rounded bg-slate-900/40">
                                      <h3 class="font-bold text-lg text-white mb-4">Sample Generated View:</h3>
                                      <div class="p-4 bg-black/20 rounded border border-white/5">
                                        ${activeProject.pages[0]?.name === "Home Dashboard" ? `
                                          <div class="flex justify-between items-center mb-6">
                                            <h4 class="text-xl font-bold text-orange-500">FoodExpress</h4>
                                            <span class="bg-orange-500/20 text-orange-400 border border-orange-500/30 px-3 py-1 rounded text-xs font-bold">Cart (0)</span>
                                          </div>
                                          <div class="text-center py-8">
                                            <h2 class="text-2xl font-black mb-2 text-white">Craving delicious meals?</h2>
                                            <p class="text-slate-400 text-xs mb-6">Delivered fast from local restaurants.</p>
                                            <input class="px-4 py-2 bg-slate-800 border border-slate-700 rounded w-full max-w-xs text-xs text-center focus:outline-none" placeholder="Enter delivery location..." />
                                          </div>
                                        ` : `
                                          <div class="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                                            <h4 class="font-mono text-sm font-bold tracking-wider">VIVIDLENS GALLERY</h4>
                                            <span class="text-xs hover:underline text-slate-400 cursor-pointer">Hire Photographer</span>
                                          </div>
                                          <div class="grid grid-cols-3 gap-3">
                                            <div class="h-28 bg-zinc-800 rounded animate-pulse"></div>
                                            <div class="h-28 bg-zinc-800 rounded animate-pulse"></div>
                                            <div class="h-28 bg-zinc-800 rounded animate-pulse"></div>
                                          </div>
                                        `}
                                      </div>
                                    </div>
                                  </div>
                                </body>
                              </html>
                            `}
                            className="w-full flex-1 border-0"
                          />
                        </div>
                      ) : (
                        <div className="text-center text-slate-500">
                          <Eye className="w-10 h-10 mx-auto text-slate-600 mb-3" />
                          <p className="text-xs font-mono">No active project preview.</p>
                          <p className="text-[10px] text-slate-600 mt-1">Enter a prompt above to compile layouts.</p>
                        </div>
                      )}
                    </div>
                  )}

                  {sandboxTab === 'code' && (
                    <div className="flex-1 flex gap-4 h-full min-h-0">
                      {activeProject ? (
                        <>
                          {/* File tree sidebar */}
                          <div className="w-48 border-r border-white/5 pr-4 space-y-1 overflow-y-auto font-mono text-[10px] text-slate-400 shrink-0">
                            <span className="text-[8px] text-slate-600 font-bold block mb-2">PAGES/ROUTERS</span>
                            {activeProject.pages.map((p: any, idx: number) => (
                              <button
                                key={idx}
                                onClick={() => setSelectedFileIndex(idx)}
                                className={`w-full text-left px-2 py-1 rounded truncate flex items-center space-x-1.5 ${selectedFileIndex === idx ? 'bg-indigo-500/10 text-indigo-400' : 'hover:bg-white/5'}`}
                              >
                                <FileCode2 className="w-3 h-3 text-indigo-400 shrink-0" />
                                <span>{p.name}</span>
                              </button>
                            ))}
                            
                            {activeProject.components.length > 0 && (
                              <>
                                <span className="text-[8px] text-slate-600 font-bold block mt-4 mb-2">COMPONENTS</span>
                                {activeProject.components.map((c: any, idx: number) => (
                                  <button
                                    key={idx}
                                    className="w-full text-left px-2 py-1 rounded truncate flex items-center space-x-1.5 hover:bg-white/5"
                                  >
                                    <Layers className="w-3 h-3 text-purple-400 shrink-0" />
                                    <span>{c.name}</span>
                                  </button>
                                ))}
                              </>
                            )}
                          </div>
                          
                          {/* Code content viewer */}
                          <div className="flex-1 bg-black/40 border border-white/5 rounded p-4 font-mono text-[11px] text-indigo-200 overflow-y-auto whitespace-pre">
                            {activeProject.pages[selectedFileIndex]?.content}
                          </div>
                        </>
                      ) : (
                        <div className="flex-1 flex items-center justify-center text-slate-500 font-mono text-xs">
                          No generated code files.
                        </div>
                      )}
                    </div>
                  )}

                  {sandboxTab === 'schema' && (
                    <div className="flex-1 flex flex-col h-full min-h-0 font-mono text-xs">
                      {activeProject ? (
                        <div className="flex-1 bg-black/40 border border-white/5 rounded p-4 text-emerald-300 overflow-y-auto whitespace-pre">
                          {activeProject.schema}
                        </div>
                      ) : (
                        <div className="flex-1 flex items-center justify-center text-slate-500 font-mono">
                          No database schemas synthesized yet.
                        </div>
                      )}
                    </div>
                  )}

                  {sandboxTab === 'logs' && (
                    <div className="flex-1 flex flex-col h-full min-h-0 bg-black/60 rounded border border-white/5 p-4 font-mono text-xs text-slate-300 space-y-2 overflow-y-auto scrollbar">
                      {generationLogs.map((log, index) => (
                        <div key={index} className="flex items-start space-x-1.5">
                          <span className="text-indigo-400 font-bold">&gt;</span>
                          <span>{log}</span>
                        </div>
                      ))}
                      {isGenerating && (
                        <div className="animate-pulse flex items-center space-x-1 text-slate-500 mt-2">
                          <span className="w-1.5 h-1.5 bg-slate-500 rounded-full" />
                          <span className="w-1.5 h-1.5 bg-slate-500 rounded-full" />
                          <span className="w-1.5 h-1.5 bg-slate-500 rounded-full" />
                        </div>
                      )}
                      {generationLogs.length === 0 && !isGenerating && (
                        <span className="text-slate-600">Waiting for next engine execution trigger...</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PROJECTS VIEW */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-mono font-bold">YOUR ARCHIVED PROJECTS</h3>
                <Button variant="glow" size="sm" onClick={() => setActiveTab('prompt')}>
                  <Plus className="w-4 h-4 mr-1.5" />
                  New Project
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {projects.map((proj, idx) => (
                  <Card key={idx} className="border-white/5 bg-slate-950/30 hover:border-indigo-500/20 transition-all duration-300">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-sm font-bold">{proj.title}</CardTitle>
                        <Badge variant="success">Completed</Badge>
                      </div>
                      <CardDescription className="text-[10px] font-mono mt-1">Prompt: "{proj.prompt}"</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-4 border-t border-white/5 mt-4 flex items-center justify-between text-[10px] font-mono text-slate-500">
                      <span>Created: {proj.createdAt}</span>
                      <button 
                        onClick={() => {
                          setPrompt(proj.prompt);
                          setActiveTab('prompt');
                          // Trigger template data loading
                          let templateData = TEMPLATES.default;
                          if (proj.prompt.toLowerCase().includes('food')) {
                            templateData = TEMPLATES.food;
                          } else if (proj.prompt.toLowerCase().includes('portfolio')) {
                            templateData = TEMPLATES.portfolio;
                          }
                          setActiveProject({
                            title: proj.title,
                            prompt: proj.prompt,
                            pages: templateData.pages,
                            components: templateData.components,
                            schema: templateData.schema,
                            liveUrl: `https://${proj.title.toLowerCase().replace(/ /g, '-')}.forge.ai`,
                          });
                          setSandboxTab('preview');
                        }}
                        className="text-indigo-400 hover:underline flex items-center"
                      >
                        <Eye className="w-3.5 h-3.5 mr-1" />
                        View Code
                      </button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: DEPLOYMENTS VIEW */}
          {activeTab === 'deployments' && (
            <div className="space-y-6">
              <h3 className="text-lg font-mono font-bold">ACTIVE BUILD RUNNERS</h3>
              <div className="bg-slate-950/20 rounded-lg border border-white/5 overflow-hidden">
                <table className="w-full text-xs font-mono text-left border-collapse">
                  <thead>
                    <tr className="bg-black/40 border-b border-white/5 text-slate-500">
                      <th className="p-4">PROJECT</th>
                      <th className="p-4">BRANCH</th>
                      <th className="p-4">STATUS</th>
                      <th className="p-4">LIVE SERVICE</th>
                      <th className="p-4">BUILT TIME</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deployments.map((dep, idx) => (
                      <tr key={idx} className="border-b border-white/5 hover:bg-white/5">
                        <td className="p-4 font-bold">{dep.projectTitle}</td>
                        <td className="p-4 text-slate-400">{dep.branch}</td>
                        <td className="p-4">
                          <span className="inline-flex items-center text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 text-[10px]">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            {dep.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <a href={dep.liveUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline flex items-center">
                            {dep.liveUrl}
                            <ExternalLink className="w-3 h-3 ml-1" />
                          </a>
                        </td>
                        <td className="p-4 text-slate-500">{dep.createdAt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: BILLING & LIMITS VIEW */}
          {activeTab === 'billing' && (
            <div className="max-w-3xl space-y-6">
              <h3 className="text-lg font-mono font-bold">STRIPE BILLING METRICS</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-white/5 bg-slate-950/30">
                  <CardHeader>
                    <CardTitle className="text-xs font-mono text-slate-400">PLAN DETAILS</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold">Pro Dev Plan</span>
                      <Badge variant="purple">Active</Badge>
                    </div>
                    <p className="text-xs text-slate-400">Next renewal charge is $49.00 USD on June 21, 2026.</p>
                    <Button variant="outline" className="w-full bg-white/5 border-white/10 text-xs" onClick={() => alert("Redirecting to Stripe Customer Portal...")}>
                      Manage Subscription
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-white/5 bg-slate-950/30">
                  <CardHeader>
                    <CardTitle className="text-xs font-mono text-slate-400">CREDIT LIMITS</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span>Projects (Used/Total)</span>
                        <span>{projects.length} / 20</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500" style={{ width: `${(projects.length / 20) * 100}%` }} />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span>Token Generations (Usage)</span>
                        <span>125,000 / 500,000</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500" style={{ width: `${(125000 / 500000) * 100}%` }} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* TAB 5: TEAM ACCESS VIEW */}
          {activeTab === 'team' && (
            <div className="max-w-3xl space-y-6">
              <h3 className="text-lg font-mono font-bold">RBAC WORKSPACE MEMBERS</h3>

              <Card className="border-white/5 bg-slate-950/30">
                <CardHeader>
                  <CardTitle className="text-sm">INVITE TEAM MEMBERS</CardTitle>
                  <CardDescription className="text-xs">Invite coworkers to edit generated files and audit compilation builds.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={inviteTeamMember} className="flex gap-2">
                    <Input
                      required
                      type="email"
                      placeholder="colleague@domain.com"
                      value={inviteEmail}
                      onChange={e => setInviteEmail(e.target.value)}
                    />
                    <select
                      value={inviteRole}
                      onChange={e => setInviteRole(e.target.value as any)}
                      className="bg-black/60 border border-white/10 rounded-md px-3 text-xs font-mono text-slate-300 focus:outline-none"
                    >
                      <option value="MEMBER">MEMBER</option>
                      <option value="CREATOR">CREATOR</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                    <Button variant="glow" type="submit" className="text-xs">Invite</Button>
                  </form>
                </CardContent>
              </Card>

              <div className="bg-slate-950/20 rounded-lg border border-white/5 overflow-hidden">
                <table className="w-full text-xs font-mono text-left">
                  <thead>
                    <tr className="bg-black/40 border-b border-white/5 text-slate-500">
                      <th className="p-4">EMAIL</th>
                      <th className="p-4">ROLE</th>
                      <th className="p-4">STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teamMembers.map((m, idx) => (
                      <tr key={idx} className="border-b border-white/5 hover:bg-white/5">
                        <td className="p-4 font-bold">{m.email}</td>
                        <td className="p-4">
                          <Badge variant={m.role === 'ADMIN' ? 'destructive' : m.role === 'CREATOR' ? 'purple' : 'secondary'}>
                            {m.role}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-0.5 rounded text-[10px] ${m.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                            {m.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: API KEY CREDENTIALS VIEW */}
          {activeTab === 'keys' && (
            <div className="max-w-3xl space-y-6">
              <h3 className="text-lg font-mono font-bold">API ACCESS KEYS</h3>

              <Card className="border-white/5 bg-slate-950/30">
                <CardHeader>
                  <CardTitle className="text-sm">GENERATE SECRET TOKEN</CardTitle>
                  <CardDescription className="text-xs">Use this token to trigger autonomous agent code builds from external tools or webhooks.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={createApiKey} className="flex gap-2">
                    <Input
                      required
                      placeholder="e.g. CI/CD webhook deployment Key"
                      value={newKeyName}
                      onChange={e => setNewKeyName(e.target.value)}
                    />
                    <Button variant="glow" type="submit" className="text-xs shrink-0">CREATE KEY</Button>
                  </form>
                </CardContent>
              </Card>

              <div className="bg-slate-950/20 rounded-lg border border-white/5 overflow-hidden">
                <table className="w-full text-xs font-mono text-left">
                  <thead>
                    <tr className="bg-black/40 border-b border-white/5 text-slate-500">
                      <th className="p-4">NAME</th>
                      <th className="p-4">TOKEN</th>
                      <th className="p-4">CREATED</th>
                    </tr>
                  </thead>
                  <tbody>
                    {apiKeys.map((key, idx) => (
                      <tr key={idx} className="border-b border-white/5 hover:bg-white/5">
                        <td className="p-4 font-bold">{key.name}</td>
                        <td className="p-4 text-slate-400">{key.value}</td>
                        <td className="p-4 text-slate-500">{key.createdAt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
