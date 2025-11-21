import React from 'react';
import { useApp } from '../services/store';
import { Search, MapPin, Calendar, Users, Check } from 'lucide-react';

export const Explore: React.FC = () => {
  const { events, toggleRSVP } = useApp();

  return (
    <div className="pt-20 pb-24 px-4 min-h-screen w-full max-w-md mx-auto">
      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input 
            type="text" 
            placeholder="Search events, people, clubs..." 
            className="w-full glass-panel pl-12 pr-4 py-3 rounded-2xl text-white placeholder-gray-500 outline-none focus:border-secondary transition-colors"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto pb-2 mb-6 no-scrollbar">
        {['All', 'Parties', 'Workshops', 'Sports', 'Music'].map((cat, i) => (
            <button key={cat} className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap ${i === 0 ? 'bg-white text-black' : 'glass-panel text-gray-300'}`}>
                {cat}
            </button>
        ))}
      </div>

      <h2 className="text-xl font-bold text-white mb-4">Upcoming Events</h2>

      <div className="grid gap-4">
        {events.map(event => (
          <div key={event.id} className="glass-panel rounded-2xl overflow-hidden group">
            <div className="relative h-40">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-secondary border border-secondary/20">
                    {event.category}
                </div>
            </div>
            <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg leading-tight text-white">{event.title}</h3>
                </div>
                
                <div className="flex items-center text-gray-400 text-sm mb-2">
                    <Calendar size={14} className="mr-2 text-primary" />
                    {event.date}
                </div>
                <div className="flex items-center text-gray-400 text-sm mb-4">
                    <MapPin size={14} className="mr-2 text-primary" />
                    {event.location}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <div className="flex items-center text-xs text-gray-400">
                        <Users size={14} className="mr-1" />
                        {event.attendees} going
                    </div>
                    <button 
                        onClick={() => toggleRSVP(event.id)}
                        className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${event.isRSVP ? 'bg-green-500/20 text-green-400 border border-green-500/50' : 'bg-white text-black hover:bg-secondary'}`}
                    >
                        {event.isRSVP ? <span className="flex items-center gap-1"><Check size={14}/> Going</span> : 'RSVP'}
                    </button>
                </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};