import React, { useState } from 'react';
import { useApp } from '../services/store';
import { AppView } from '../types';
import { AVAILABLE_PASSIONS } from '../constants';
import { ChevronLeft, Check, Sparkles } from 'lucide-react';

export const Onboarding: React.FC = () => {
  const { setUser, setView } = useApp();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [selectedPassions, setSelectedPassions] = useState<string[]>([]);

  const handleFinish = () => {
    const newUser = {
      id: Date.now().toString(),
      name,
      handle: `@${name.toLowerCase().replace(/\s/g, '')}`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      passions: selectedPassions,
      bio: 'New to Campusphere ✨',
      stats: { followers: 0, following: 0, posts: 0 }
    };
    
    // Simulate API delay
    localStorage.setItem('campusphere_user', JSON.stringify(newUser));
    setUser(newUser);
    setView(AppView.HOME);
  };

  const togglePassion = (p: string) => {
    if (selectedPassions.includes(p)) {
      setSelectedPassions(prev => prev.filter(i => i !== p));
    } else {
      if (selectedPassions.length < 5) {
        setSelectedPassions(prev => [...prev, p]);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative z-10">
      {step === 1 && (
        <div className="w-full max-w-sm text-center animate-in fade-in slide-in-from-bottom-10 duration-700">
           <div className="w-20 h-20 bg-gradient-to-tr from-secondary to-primary rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-[0_0_40px_rgba(139,92,246,0.5)] rotate-3">
             <Sparkles size={40} className="text-white" />
           </div>
           <h1 className="text-4xl font-bold mb-2">Welcome to <span className="text-gradient">Campusphere</span></h1>
           <p className="text-gray-400 mb-8">Connect, share, and discover everything happening on your campus.</p>
           
           <button 
             onClick={() => setStep(2)}
             className="w-full py-4 btn-gradient rounded-xl font-bold text-white shadow-lg hover:shadow-primary/50 transition-all"
           >
             Get Started
           </button>
           <p className="mt-6 text-sm text-gray-500">Already have an account? <span className="text-secondary cursor-pointer" onClick={() => setView(AppView.AUTH)}>Sign In</span></p>
        </div>
      )}

      {step === 2 && (
        <div className="w-full max-w-sm animate-in fade-in slide-in-from-right-10 duration-500">
            <button onClick={() => setStep(1)} className="mb-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white"><ChevronLeft size={24} /></button>
            <h2 className="text-3xl font-bold mb-2">What's your name?</h2>
            <p className="text-gray-400 mb-8">This will be your display name.</p>
            
            <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Jordan"
                className="w-full bg-transparent border-b-2 border-gray-700 focus:border-secondary text-2xl py-2 outline-none text-white placeholder-gray-600 transition-colors mb-8"
                autoFocus
            />
            
            <button 
                disabled={name.length < 2}
                onClick={() => setStep(3)}
                className="w-full py-4 bg-white text-black rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
                Next
            </button>
        </div>
      )}

      {step === 3 && (
        <div className="w-full max-w-sm animate-in fade-in slide-in-from-right-10 duration-500">
            <button onClick={() => setStep(2)} className="mb-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white"><ChevronLeft size={24} /></button>
            <h2 className="text-3xl font-bold mb-2">Your Passions</h2>
            <p className="text-gray-400 mb-6">Pick at least 3 topics you love.</p>
            
            <div className="flex flex-wrap gap-3 mb-8 max-h-[50vh] overflow-y-auto">
                {AVAILABLE_PASSIONS.map(passion => {
                    const isSelected = selectedPassions.includes(passion);
                    return (
                        <button
                            key={passion}
                            onClick={() => togglePassion(passion)}
                            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${isSelected ? 'bg-secondary text-black border-secondary shadow-[0_0_15px_rgba(255,215,0,0.4)]' : 'bg-transparent text-gray-300 border-gray-700 hover:border-gray-500'}`}
                        >
                            {passion}
                        </button>
                    )
                })}
            </div>
            
            <button 
                disabled={selectedPassions.length < 3}
                onClick={handleFinish}
                className="w-full py-4 btn-gradient rounded-xl font-bold text-white shadow-lg disabled:opacity-50 disabled:shadow-none transition-all"
            >
                Enter Campusphere
            </button>
        </div>
      )}
    </div>
  );
};