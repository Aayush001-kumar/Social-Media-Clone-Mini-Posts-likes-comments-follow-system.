import React, { useState } from 'react';
import { useApp } from '../services/store';
import { Settings, LogOut, Sparkles, MapPin } from 'lucide-react';
import { generateBio } from '../services/geminiService';

export const Profile: React.FC = () => {
  const { user, logout, setUser } = useApp();
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);

  if (!user) return null;

  const handleGenerateBio = async () => {
      setIsGeneratingBio(true);
      const newBio = await generateBio(user.passions);
      setUser({ ...user, bio: newBio });
      setIsGeneratingBio(false);
  };

  return (
    <div className="pt-24 pb-24 px-4 min-h-screen w-full max-w-md mx-auto relative">
       {/* Background Decoration */}
       <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-purple-900/20 to-transparent -z-10" />

      <div className="flex flex-col items-center text-center mb-8">
        <div className="relative mb-4 group cursor-pointer">
             <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-secondary to-primary">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-black">
                     <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                </div>
             </div>
             <div className="absolute bottom-1 right-1 bg-black text-white p-1.5 rounded-full border border-gray-800">
                <Settings size={16} />
             </div>
        </div>
        
        <h1 className="text-2xl font-bold text-white mb-1">{user.name}</h1>
        <p className="text-secondary text-sm font-medium mb-4">{user.handle}</p>

        {/* Bio Section with AI */}
        <div className="glass-panel px-4 py-3 rounded-2xl mb-6 max-w-xs relative group">
            <p className="text-gray-300 text-sm italic">"{user.bio}"</p>
            <button 
                onClick={handleGenerateBio}
                disabled={isGeneratingBio}
                className="absolute -top-3 -right-3 bg-gradient-to-r from-primary to-purple-600 text-white p-1.5 rounded-full shadow-lg scale-0 group-hover:scale-100 transition-transform"
                title="AI Rewrite Bio"
            >
                <Sparkles size={14} className={isGeneratingBio ? "animate-spin" : ""} />
            </button>
        </div>

        <div className="flex gap-8 mb-8">
            <div className="text-center">
                <div className="text-lg font-bold text-white">{user.stats?.posts}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Posts</div>
            </div>
            <div className="text-center">
                <div className="text-lg font-bold text-white">{user.stats?.followers}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Followers</div>
            </div>
            <div className="text-center">
                <div className="text-lg font-bold text-white">{user.stats?.following}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">Following</div>
            </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
            {user.passions.map(p => (
                <span key={p} className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-300 border border-white/10">
                    {p}
                </span>
            ))}
        </div>

        <button 
            onClick={logout}
            className="flex items-center gap-2 text-red-500 bg-red-500/10 px-6 py-3 rounded-xl hover:bg-red-500/20 transition-colors text-sm font-bold"
        >
            <LogOut size={16} />
            Sign Out
        </button>
      </div>
    </div>
  );
};