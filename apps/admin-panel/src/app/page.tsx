"use client";

import React, { useState } from 'react';
import { 
  ShieldCheck, Cpu, HardDrive, Clock, DollarSign, 
  Search, Users, Activity, FileText, AlertTriangle, AlertCircle
} from 'lucide-react';
import { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, Badge, Input } from '@forge/ui';

// Mock system stats
const SYSTEM_METRICS = [
  { label: "Active Sandbox VM Containers", value: "42 / 200", change: "+12% this hour", icon: HardDrive, color: "text-indigo-400" },
  { label: "Mean API Response Latency", value: "385 ms", change: "-20ms from yesterday", icon: Clock, color: "text-purple-400" },
  { label: "Stripe SaaS MRR (USD)", value: "$184,200", change: "+8.4% this month", icon: DollarSign, color: "text-emerald-400" },
  { label: "Total Generated Tokens (LLM)", value: "14,842,900", change: "+2M over last week", icon: Cpu, color: "text-amber-400" }
];

// Mock Prompts
const PROMPT_MODERATION_LIST = [
  { id: "pr_1", prompt: "Create a crypto exchange with custom ledger", user: "dev@coinbase.com", status: "Approved", score: "0.01 (Safe)" },
  { id: "pr_2", prompt: "Build a photoblog for travel captures", user: "alice@travels.org", status: "Approved", score: "0.00 (Safe)" },
  { id: "pr_3", prompt: "Clone standard checkout routing logic", user: "indie@hack.net", status: "Approved", score: "0.02 (Safe)" }
];

// Mock Audits
const SYSTEM_AUDITS = [
  { timestamp: "2026-05-21 11:30:12", action: "REFRESH_TOKEN_ROTATION", details: "Rotated session keys for user usr_1", user: "usr_1" },
  { timestamp: "2026-05-21 11:25:00", action: "PROJECT_DEPLOYED", details: "Successfully launched live sandbox container for fitsync-tracker", user: "usr_1" },
  { timestamp: "2026-05-21 11:10:45", action: "STRIPE_WEBHOOK_RECEIVED", details: "Plan upgraded to TEAM subscription for organization org_9", user: "System" }
];

export default function AdminDashboard() {
  const [prompts, setPrompts] = useState(PROMPT_MODERATION_LIST);
  const [filterText, setFilterText] = useState("");

  const handleModeration = (id: string, action: 'Approved' | 'Flagged') => {
    setPrompts(prev => prev.map(p => p.id === id ? { ...p, status: action } : p));
  };

  return (
    <div className="min-h-screen bg-[#070709] text-slate-100 p-6 space-y-8 font-sans">
      
      {/* HEADER SECTION */}
      <header className="flex justify-between items-center border-b border-white/5 pb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-mono tracking-tight flex items-center">
              FORGE CONTROL CENTER
              <Badge variant="destructive" className="ml-3 text-[9px] px-1.5 py-0 border-rose-500/10">
                ROOT ACCESS
              </Badge>
            </h1>
            <p className="text-xs text-slate-500 font-mono mt-0.5">Admin-only operations dashboard</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono bg-slate-900 border border-white/5 px-3 py-1.5 rounded">
          <Activity className="w-3.5 h-3.5 text-emerald-400 mr-2 animate-pulse" />
          <span>Ingress Nodes: Operational</span>
        </div>
      </header>

      {/* METRICS STATS GRID */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {SYSTEM_METRICS.map((stat, idx) => {
          const IconComp = stat.icon;
          return (
            <Card key={idx} className="border-white/5 bg-slate-950/30">
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">{stat.label}</p>
                    <h3 className="text-2xl font-extrabold mt-2 font-mono">{stat.value}</h3>
                  </div>
                  <div className={`p-2.5 rounded-lg bg-white/5 ${stat.color}`}>
                    <IconComp className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-[10px] font-mono text-emerald-400 mt-4 flex items-center">
                  <span>{stat.change}</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </section>

      {/* SYSTEM OPERATIONS SPLIT LAYOUT */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: Prompt Moderation queue */}
        <div className="lg:col-span-7 space-y-4">
          <Card className="border-white/5 bg-slate-950/30">
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-sm font-mono">LLM PROMPT MODERATION QUEUE</CardTitle>
                <CardDescription className="text-xs">Audit LLM requests and check safety classifiers.</CardDescription>
              </div>
              <Input
                placeholder="Search prompt contents..."
                className="max-w-xs h-8 text-xs font-mono"
                value={filterText}
                onChange={e => setFilterText(e.target.value)}
              />
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-xs font-mono text-left">
                  <thead>
                    <tr className="border-b border-white/5 text-slate-500">
                      <th className="py-2.5">USER</th>
                      <th className="py-2.5">PROMPT CONTEXT</th>
                      <th className="py-2.5">SAFETY</th>
                      <th className="py-2.5 text-right">ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prompts
                      .filter(p => p.prompt.toLowerCase().includes(filterText.toLowerCase()))
                      .map((p, idx) => (
                        <tr key={idx} className="border-b border-white/5 hover:bg-white/5">
                          <td className="py-3 font-semibold text-slate-300 truncate max-w-[120px]">{p.user}</td>
                          <td className="py-3 text-slate-400 truncate max-w-[200px]">{p.prompt}</td>
                          <td className="py-3 text-emerald-400">{p.score}</td>
                          <td className="py-3 text-right">
                            {p.status === 'Approved' ? (
                              <div className="flex justify-end space-x-2">
                                <Badge variant="success">Approved</Badge>
                                <button 
                                  onClick={() => handleModeration(p.id, 'Flagged')}
                                  className="text-rose-400 hover:underline text-[10px]"
                                >
                                  Flag
                                </button>
                              </div>
                            ) : (
                              <div className="flex justify-end space-x-2">
                                <Badge variant="destructive">Flagged</Badge>
                                <button 
                                  onClick={() => handleModeration(p.id, 'Approved')}
                                  className="text-emerald-400 hover:underline text-[10px]"
                                >
                                  Approve
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* RIGHT COLUMN: Realtime secure audit logs */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="border-white/5 bg-slate-950/30">
            <CardHeader>
              <CardTitle className="text-sm font-mono flex items-center">
                <FileText className="w-4 h-4 mr-2 text-rose-400" />
                SECURITY AUDIT LOGS
              </CardTitle>
              <CardDescription className="text-xs">Real-time JWT rotation and workspace invite alerts.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 font-mono text-[10px] max-h-80 overflow-y-auto pr-2 scrollbar">
                {SYSTEM_AUDITS.map((audit, idx) => (
                  <div key={idx} className="p-3 bg-black/40 border border-white/5 rounded-lg space-y-1">
                    <div className="flex justify-between text-slate-500">
                      <span>{audit.timestamp}</span>
                      <span className="text-rose-400 font-bold">{audit.action}</span>
                    </div>
                    <p className="text-slate-300">{audit.details}</p>
                    <div className="text-slate-500 flex justify-between pt-1">
                      <span>Target: {audit.user}</span>
                      <span>Trigger: REST API</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

      </section>

    </div>
  );
}
