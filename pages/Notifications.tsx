import React, { useEffect } from 'react';
import { useApp } from '../services/store';
import { Heart, Calendar, Bell } from 'lucide-react';

export const Notifications: React.FC = () => {
  const { notifications, markNotificationsRead } = useApp();

  useEffect(() => {
    markNotificationsRead();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getIcon = (type: string) => {
    switch(type) {
        case 'like': return <Heart size={16} className="text-pink-500" />;
        case 'rsvp': return <Calendar size={16} className="text-green-500" />;
        default: return <Bell size={16} className="text-secondary" />;
    }
  };

  return (
    <div className="pt-20 pb-24 px-4 min-h-screen w-full max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-white mb-6">Notifications</h2>
      
      <div className="space-y-3">
        {notifications.length === 0 ? (
            <div className="text-center text-gray-500 py-20">No new notifications</div>
        ) : (
            notifications.map(n => (
                <div key={n.id} className={`glass-panel p-4 rounded-2xl flex items-start gap-4 transition-colors ${!n.read ? 'border-secondary/30 bg-secondary/5' : ''}`}>
                    <div className={`p-2 rounded-full ${!n.read ? 'bg-secondary/10' : 'bg-white/5'}`}>
                        {getIcon(n.type)}
                    </div>
                    <div className="flex-1">
                        <p className="text-sm text-gray-200 leading-snug">{n.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{n.timestamp}</p>
                    </div>
                    {!n.read && <div className="w-2 h-2 bg-secondary rounded-full mt-2" />}
                </div>
            ))
        )}
      </div>
    </div>
  );
};