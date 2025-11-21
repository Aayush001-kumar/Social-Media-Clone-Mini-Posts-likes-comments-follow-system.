import React, { useState, useEffect } from 'react';
import { X, Image as ImageIcon, Sparkles } from 'lucide-react';
import { useApp } from '../services/store';
import { generateEnhancedText } from '../services/geminiService';

export const CreatePostModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [content, setContent] = useState('');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const { addPost } = useApp();

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!content.trim()) return;
    addPost(content);
    setContent('');
    onClose();
  };

  const handleEnhance = async () => {
    if (!content) return;
    setIsEnhancing(true);
    const enhanced = await generateEnhancedText(content);
    setContent(enhanced);
    setIsEnhancing(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-lg glass-panel rounded-3xl p-6 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold text-white">Create Post</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white">
            <X size={20} />
          </button>
        </div>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's happening on campus?"
          className="w-full h-32 bg-transparent text-white placeholder-gray-500 resize-none focus:outline-none text-base mb-4"
        />

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <button className="p-2 text-primary hover:bg-primary/10 rounded-full transition-colors">
                <ImageIcon size={20} />
            </button>
            <button 
                onClick={handleEnhance}
                disabled={isEnhancing || !content}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${isEnhancing ? 'bg-white/10 text-gray-300' : 'bg-gradient-to-r from-secondary/20 to-primary/20 text-secondary border border-secondary/30 hover:border-secondary'}`}
            >
                <Sparkles size={14} />
                {isEnhancing ? 'Magic...' : 'AI Polish'}
            </button>
          </div>

          <button 
            onClick={handleSubmit}
            disabled={!content.trim()}
            className="px-6 py-2 bg-white text-black rounded-full font-bold text-sm hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
          >
            Post
          </button>
        </div>
      </div>
    </div>
  );
};