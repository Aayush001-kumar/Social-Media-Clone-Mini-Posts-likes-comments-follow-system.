import React from 'react';
import { useApp } from '../services/store';
import { PostCard } from '../components/PostCard';

export const Home: React.FC = () => {
  const { posts } = useApp();

  return (
    <div className="pt-20 pb-24 px-4 min-h-screen w-full max-w-md mx-auto">
      {/* Stories / Highlights Placeholder */}
      <div className="flex gap-4 overflow-x-auto pb-4 mb-4 no-scrollbar">
         {[...Array(5)].map((_, i) => (
             <div key={i} className="flex flex-col items-center space-y-1 min-w-[70px]">
                <div className={`w-16 h-16 rounded-full p-[2px] ${i === 0 ? 'bg-gradient-to-tr from-secondary to-primary' : 'bg-gray-800'}`}>
                    <div className="w-full h-full rounded-full bg-black border-2 border-black overflow-hidden">
                        <img src={`https://picsum.photos/seed/${i + 50}/100/100`} className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
                    </div>
                </div>
                <span className="text-[10px] text-gray-400">User {i+1}</span>
             </div>
         ))}
      </div>

      <h2 className="text-xl font-bold text-white mb-4">Trending Now</h2>
      
      <div className="space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};