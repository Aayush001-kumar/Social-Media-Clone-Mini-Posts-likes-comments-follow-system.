import React, { useState } from 'react';
import { Camera, Mic, Shield, X, Check } from './Icons';

export const PermissionModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<'idle' | 'requesting' | 'granted' | 'denied'>('idle');

  if (!isOpen) return null;

  const handleRequest = async () => {
    setStatus('requesting');
    try {
      // Request both permissions
      await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      
      setStatus('granted');
      localStorage.setItem('campusphere_permissions_asked', 'true');
      
      // Close automatically after success animation
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err) {
      console.error("Permission denied or error:", err);
      setStatus('denied');
      localStorage.setItem('campusphere_permissions_asked', 'true');
    }
  };

  const handleDecline = () => {
    localStorage.setItem('campusphere_permissions_asked', 'true');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-sm glass-panel rounded-3xl p-8 text-center animate-in zoom-in-95 duration-300 border border-white/10 shadow-[0_0_50px_rgba(139,92,246,0.3)]">
        
        {/* Decorative Icons */}
        <div className="flex justify-center gap-6 mb-8 relative">
          <div className="absolute inset-0 bg-secondary/20 blur-2xl rounded-full" />
          <div className={`w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 transition-all duration-500 ${status === 'granted' ? 'bg-green-500/20 border-green-500' : ''}`}>
            <Camera size={32} className={status === 'granted' ? 'text-green-400' : 'text-white'} />
          </div>
          <div className={`w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 transition-all duration-500 ${status === 'granted' ? 'bg-green-500/20 border-green-500' : ''}`}>
            <Mic size={32} className={status === 'granted' ? 'text-green-400' : 'text-white'} />
          </div>
        </div>

        {status === 'idle' && (
          <div className="animate-in fade-in duration-300">
            <h2 className="text-2xl font-bold text-white mb-3">Enable Full Experience</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Campusphere uses your camera and microphone for live event broadcasting, AR filters, and voice stories.
            </p>

            <div className="space-y-3">
              <button 
                onClick={handleRequest}
                className="w-full py-4 btn-gradient rounded-xl font-bold text-white shadow-lg hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                Allow Access
              </button>
              <button 
                onClick={handleDecline}
                className="w-full py-4 bg-white/5 hover:bg-white/10 rounded-xl font-semibold text-gray-400 transition-colors"
              >
                Maybe Later
              </button>
            </div>
            
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-600">
              <Shield size={12} />
              <span>Your privacy is protected</span>
            </div>
          </div>
        )}

        {status === 'requesting' && (
          <div className="py-8 animate-in fade-in">
            <div className="w-12 h-12 border-4 border-secondary border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
            <p className="text-lg font-semibold text-white">Waiting for permission...</p>
            <p className="text-sm text-gray-400 mt-2">Please click "Allow" in your browser popup.</p>
          </div>
        )}

        {status === 'granted' && (
          <div className="py-6 animate-in zoom-in duration-300">
             <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(34,197,94,0.5)]">
                <Check size={40} className="text-black" strokeWidth={4} />
             </div>
             <h3 className="text-2xl font-bold text-white mb-2">You're all set!</h3>
             <p className="text-gray-400">Getting things ready...</p>
          </div>
        )}

        {status === 'denied' && (
          <div className="py-4 animate-in fade-in">
             <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/50">
                <X size={32} className="text-red-500" />
             </div>
             <h3 className="text-xl font-bold text-white mb-2">Permission Denied</h3>
             <p className="text-sm text-gray-400 mb-6">We won't be able to show you live events, but you can still browse the feed.</p>
             <button 
                onClick={onClose}
                className="px-8 py-3 bg-white/10 rounded-full font-bold hover:bg-white/20 transition-colors"
             >
                Continue Anyway
             </button>
          </div>
        )}

      </div>
    </div>
  );
};