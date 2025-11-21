import React from 'react';
import { useApp } from '../services/store';
import { AppView } from '../types';
import { Home, Compass, PlusCircle, Bell, User } from './Icons';

export const Navbar: React.FC = () => {
  const { view, setView, notifications } = useApp();

  const unreadCount = notifications.filter(n => !n.read).length;

  const navItems = [
    { id: AppView.HOME, icon: Home, label: 'Home' },
    { id: AppView.EXPLORE, icon: Compass, label: 'Explore' },
    { id: 'CREATE', icon: PlusCircle, label: 'Post', special: true },
    { id: AppView.NOTIFICATIONS, icon: Bell, label: 'Alerts', badge: unreadCount },
    { id: AppView.PROFILE, icon: User, label: 'Profile' },
  ];

  // Handle create modal separately in parent
  const handleNav = (id: string) => {
    if (id === 'CREATE') {
       // Trigger modal via custom event or state in parent. 
       // For MVP simplicity, we check this in App.tsx layout or a separate global modal state.
       window.dispatchEvent(new Event('open-create-post'));
    } else {
      setView(id as AppView);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 w-full px-4 pb-6 pt-2 z-50 pointer-events-none flex justify-center">
      <div className="glass-panel pointer-events-auto w-full max-w-md rounded-2xl flex justify-around items-center py-3 px-2 shadow-2xl shadow-purple-900/20">
        {navItems.map((item) => {
          const isActive = view === item.id;
          const Icon = item.icon;
          
          if (item.special) {
            return (
              <button 
                key={item.id}
                onClick={() => handleNav(item.id)}
                className="relative -top-6 bg-white text-black p-4 rounded-full shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:scale-110 transition-transform duration-200"
              >
                <Icon size={28} strokeWidth={2.5} />
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`relative flex flex-col items-center justify-center w-12 h-12 transition-all duration-300 ${isActive ? 'text-secondary' : 'text-gray-400 hover:text-white'}`}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              {isActive && <div className="absolute -bottom-1 w-1 h-1 bg-secondary rounded-full" />}
              {item.badge ? (
                <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-[10px] flex items-center justify-center text-white rounded-full border border-black">
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const Header: React.FC = () => {
    const { view, user } = useApp();
    
    return (
        <div className="fixed top-0 left-0 w-full z-40 px-4 py-4 bg-gradient-to-b from-black/80 to-transparent">
            <div className="max-w-md mx-auto flex justify-between items-center">
                <h1 className="text-2xl font-bold tracking-tight">
                    <span className="text-white">Campu</span>
                    <span className="text-secondary">sphere</span>
                    <span className="text-primary">.</span>
                </h1>
                {user && (
                    <div className="w-8 h-8 rounded-full bg-gray-800 overflow-hidden border border-white/20">
                        <img src={user.avatar} alt="Me" className="w-full h-full object-cover" />
                    </div>
                )}
            </div>
        </div>
    )
}