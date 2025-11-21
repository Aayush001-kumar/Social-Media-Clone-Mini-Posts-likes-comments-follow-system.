import React, { useState } from 'react';
import { useApp } from '../services/store';
import { AppView } from '../types';

export const Auth: React.FC = () => {
  const { setView } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Mock login simply routes to Onboarding for this MVP flow to show the "Brand New" experience
    // In a real app, this would check credentials.
    // For the demo, let's send them to Onboarding so the user sees the whole flow
    setView(AppView.ONBOARDING);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm glass-panel p-8 rounded-3xl animate-in zoom-in duration-500">
        <h1 className="text-3xl font-bold mb-2 text-center">Sign In</h1>
        <p className="text-gray-400 text-center mb-8">Welcome back to Campusphere</p>
        
        <div className="space-y-4">
            <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Student Email"
                className="w-full bg-black/40 border border-gray-700 rounded-xl px-4 py-3 text-white focus:border-secondary outline-none transition-colors"
            />
            <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full bg-black/40 border border-gray-700 rounded-xl px-4 py-3 text-white focus:border-secondary outline-none transition-colors"
            />
            
            <button 
                onClick={handleLogin}
                className="w-full py-3 btn-gradient rounded-xl font-bold text-white shadow-lg mt-4"
            >
                Log In
            </button>

            <div className="text-center mt-4">
                <span className="text-sm text-gray-500">Don't have an account? </span>
                <button onClick={() => setView(AppView.ONBOARDING)} className="text-sm text-secondary font-bold hover:underline">
                    Sign Up
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};