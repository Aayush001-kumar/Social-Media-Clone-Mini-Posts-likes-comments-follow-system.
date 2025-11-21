import React from 'react';
import { Post } from '../types';
import { Heart, MessageCircle, Share2 } from 'lucide-react'; // Use lucide imports
import { useApp } from '../services/store';

export const PostCard: React.FC<{ post: Post }> = ({ post }) => {
  const { toggleLike } = useApp();

  return (
    <div className="glass-panel rounded-2xl p-4 mb-6 hover:border-white/20 transition-colors duration-300">
      {/* Header */}
      <div className="flex items-center mb-3">
        <img src={post.authorAvatar} alt={post.authorName} className="w-10 h-10 rounded-full object-cover border border-white/10" />
        <div className="ml-3">
          <h3 className="font-semibold text-sm text-white">{post.authorName}</h3>
          <p className="text-xs text-gray-400">{post.timestamp}</p>
        </div>
      </div>

      {/* Content */}
      <p className="text-sm text-gray-200 mb-3 leading-relaxed">
        {post.content}
      </p>

      {/* Image */}
      {post.image && (
        <div className="rounded-xl overflow-hidden mb-4 relative group">
          <img src={post.image} alt="Post" className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between text-gray-400 pt-2 border-t border-white/5">
        <button 
            onClick={() => toggleLike(post.id)}
            className={`flex items-center space-x-1 transition-colors ${post.isLiked ? 'text-pink-500' : 'hover:text-pink-400'}`}
        >
            <Heart size={18} fill={post.isLiked ? "currentColor" : "none"} />
            <span className="text-xs font-medium">{post.likes}</span>
        </button>
        
        <button className="flex items-center space-x-1 hover:text-white transition-colors">
            <MessageCircle size={18} />
            <span className="text-xs font-medium">{post.comments}</span>
        </button>

        <button className="flex items-center space-x-1 hover:text-white transition-colors">
            <Share2 size={18} />
        </button>
      </div>
    </div>
  );
};