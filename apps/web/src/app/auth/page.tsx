"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, Mail, Lock, User, ShieldAlert, ArrowLeft } from 'lucide-react';
import { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Input } from '@forge/ui';

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'ADMIN' | 'CREATOR' | 'MEMBER'>('CREATOR');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Mock API Auth Process
    setTimeout(() => {
      setLoading(false);
      if (mode === 'forgot') {
        alert("Password reset OTP has been sent to your email!");
        setMode('login');
        return;
      }
      
      // Store session data locally
      localStorage.setItem('forge_user', JSON.stringify({
        id: 'usr_1',
        email: email || 'user@example.com',
        name: name || 'Demo Engineer',
        role: role,
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80'
      }));
      localStorage.setItem('forge_token', 'mock_jwt_access_token');
      localStorage.setItem('forge_refresh_token', 'mock_jwt_refresh_token');
      
      router.push('/dashboard');
    }, 1000);
  };

  return (
    <div className="relative min-h-screen bg-[#060608] grid-bg flex flex-col justify-center items-center px-4 py-12 text-slate-100">
      <div className="absolute top-[20%] left-[20%] w-[35%] h-[35%] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      {/* BACK TO HOME */}
      <Link href="/" className="absolute top-6 left-6 text-slate-400 hover:text-white flex items-center text-xs font-mono transition-colors">
        <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
        BACK TO LANDING
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* LOGO */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 mb-3">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight">
            FORGE <span className="text-indigo-400">AI</span>
          </span>
          <span className="text-xs text-slate-500 mt-1">Autonomous Agent Cloud Sandbox</span>
        </div>

        <Card glass className="border-white/5 bg-slate-950/40 shadow-2xl">
          <CardHeader>
            <CardTitle>
              {mode === 'login' && 'Welcome Back'}
              {mode === 'register' && 'Create Workspace Account'}
              {mode === 'forgot' && 'Reset Secure Password'}
            </CardTitle>
            <CardDescription>
              {mode === 'login' && 'Sign in to access your platform builder projects'}
              {mode === 'register' && 'Sign up to configure vector databases & deploy apps'}
              {mode === 'forgot' && 'Receive an OTP link to configure credentials'}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <>
                  <div className="space-y-1">
                    <label className="text-xs text-slate-400 font-mono">FULL NAME</label>
                    <Input
                      required
                      placeholder="e.g. Satoshi Nakamoto"
                      icon={<User className="w-4 h-4" />}
                      value={name}
                      onChange={e => setName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-slate-400 font-mono block">WORKSPACE ROLE (RBAC)</label>
                    <div className="grid grid-cols-3 gap-2 mt-1.5">
                      {(['CREATOR', 'MEMBER', 'ADMIN'] as const).map(r => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRole(r)}
                          className={`px-3 py-1.5 rounded-lg border text-xs font-mono transition-all ${
                            role === r 
                              ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400' 
                              : 'border-white/5 bg-black/40 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div className="space-y-1">
                <label className="text-xs text-slate-400 font-mono">EMAIL ADDRESS</label>
                <Input
                  required
                  type="email"
                  placeholder="name@company.com"
                  icon={<Mail className="w-4 h-4" />}
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </div>

              {mode !== 'forgot' && (
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="text-xs text-slate-400 font-mono">SECRET PASSWORD</label>
                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={() => setMode('forgot')}
                        className="text-[10px] text-indigo-400 hover:text-indigo-300 font-mono"
                      >
                        FORGOT PASSWORD?
                      </button>
                    )}
                  </div>
                  <Input
                    required
                    type="password"
                    placeholder="••••••••"
                    icon={<Lock className="w-4 h-4" />}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                  />
                </div>
              )}

              {error && (
                <div className="flex items-center space-x-2 text-destructive text-xs bg-destructive/10 border border-destructive/20 p-2.5 rounded-lg font-mono">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <Button variant="glow" type="submit" loading={loading} className="w-full mt-2 font-mono">
                {mode === 'login' && 'SIGN IN TO CONSOLE'}
                {mode === 'register' && 'GENERATE ACCOUNT'}
                {mode === 'forgot' && 'REQUEST OTP RESET'}
              </Button>
            </form>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/5" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-[#0b0b10] px-2 text-slate-500 font-mono text-[10px]">OR CONTINUE WITH</span>
              </div>
            </div>

            {/* GOOGLE OAUTH */}
            <Button
              variant="outline"
              type="button"
              className="w-full bg-white/5 border-white/10 hover:bg-white/10 font-mono text-xs"
              onClick={handleSubmit}
            >
              <svg className="w-3.5 h-3.5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.57 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
              </svg>
              CONNECT VIA GOOGLE CLOUD
            </Button>
          </CardContent>

          <CardFooter className="justify-center">
            <span className="text-xs text-slate-500 font-mono">
              {mode === 'login' && (
                <>
                  New developer?{' '}
                  <button onClick={() => setMode('register')} className="text-indigo-400 hover:text-indigo-300">
                    Create account
                  </button>
                </>
              )}
              {mode === 'register' && (
                <>
                  Already registered?{' '}
                  <button onClick={() => setMode('login')} className="text-indigo-400 hover:text-indigo-300">
                    Sign in
                  </button>
                </>
              )}
              {mode === 'forgot' && (
                <button onClick={() => setMode('login')} className="text-indigo-400 hover:text-indigo-300">
                  Back to Sign In
                </button>
              )}
            </span>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
