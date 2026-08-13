import React, { useState } from 'react';
import { X, Mail, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, closeAuthModal, signInWithEmail, signUpWithEmail, isLoading } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!email || !email.includes('@')) {
      setStatusMessage({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    if (mode === 'signup' && !name.trim()) {
      setStatusMessage({ type: 'error', text: 'Please enter your full name for membership.' });
      return;
    }

    if (mode === 'login') {
      const res = await signInWithEmail(email);
      setStatusMessage({ type: res.success ? 'success' : 'error', text: res.message });
    } else {
      const res = await signUpWithEmail(email, name);
      setStatusMessage({ type: res.success ? 'success' : 'error', text: res.message });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-md bg-[#141414] border border-[#2a2a2a] rounded-xl shadow-2xl overflow-hidden relative">
        
        {/* Close Button */}
        <button
          onClick={closeAuthModal}
          className="absolute top-4 right-4 p-2 text-[#a3a3a3] hover:text-white transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-b from-[#1f1f1f] to-[#141414] border-b border-[#2a2a2a] text-center">
          <span className="px-2.5 py-0.5 text-[10px] font-mono tracking-widest bg-[#b91c1c]/20 text-[#b91c1c] border border-[#b91c1c]/40 rounded uppercase">
            VIP DROP ACCESS
          </span>
          <h3 className="font-heading text-3xl text-white tracking-wider uppercase mt-2">
            STUDIO <span className="text-[#b91c1c]">MEMBER PASS</span>
          </h3>
          <p className="text-xs text-[#a3a3a3] mt-1 font-sans">
            Sign in to track orders, save shipping addresses, and unlock early drop links.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-[#2a2a2a]">
          <button
            onClick={() => { setMode('login'); setStatusMessage(null); }}
            className={`flex-1 py-3 text-xs font-mono uppercase tracking-widest border-b-2 transition-colors ${
              mode === 'login'
                ? 'border-[#b91c1c] text-white font-bold bg-[#0a0a0a]'
                : 'border-transparent text-[#a3a3a3] hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setMode('signup'); setStatusMessage(null); }}
            className={`flex-1 py-3 text-xs font-mono uppercase tracking-widest border-b-2 transition-colors ${
              mode === 'signup'
                ? 'border-[#b91c1c] text-white font-bold bg-[#0a0a0a]'
                : 'border-transparent text-[#a3a3a3] hover:text-white'
            }`}
          >
            Create Pass
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {statusMessage && (
            <div className={`p-3 rounded border text-xs font-mono ${
              statusMessage.type === 'success'
                ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800'
                : 'bg-red-950/60 text-red-300 border-red-800'
            }`}>
              {statusMessage.text}
            </div>
          )}

          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-mono text-[#a3a3a3] mb-1 uppercase">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-[#a3a3a3] absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="w-full pl-9 pr-4 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-mono text-[#a3a3a3] mb-1 uppercase">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#a3a3a3] absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@domain.com"
                className="w-full pl-9 pr-4 py-2.5 bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white text-xs font-mono focus:border-[#b91c1c] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-[#b91c1c] text-white font-mono text-xs uppercase tracking-widest rounded font-bold hover:bg-red-700 transition-colors shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? 'Processing...' : mode === 'login' ? 'Authenticate & Enter' : 'Register Drop Account'}
          </button>

          <div className="pt-2 text-center">
            <span className="text-[10px] font-mono text-[#a3a3a3] flex items-center justify-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#b91c1c]" /> Supabase Auth Enabled
            </span>
          </div>

        </form>

      </div>
    </div>
  );
};
