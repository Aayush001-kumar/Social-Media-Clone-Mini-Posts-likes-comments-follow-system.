import React from 'react';

export const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10 bg-black">
      {/* Purple Blob */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-900/40 rounded-full blur-[100px] animate-blob opacity-60 mix-blend-screen" />
      
      {/* Gold/Yellow Blob */}
      <div className="absolute top-[40%] right-[-10%] w-[400px] h-[400px] bg-yellow-700/30 rounded-full blur-[100px] animate-blob opacity-50 mix-blend-screen" style={{ animationDelay: '2s' }} />
      
      {/* Blue/Cyan Blob */}
      <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] bg-blue-900/30 rounded-full blur-[120px] animate-blob opacity-40 mix-blend-screen" style={{ animationDelay: '4s' }} />
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
    </div>
  );
};