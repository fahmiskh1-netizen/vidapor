
import React from 'react';

interface VideoPlayerProps {
  src: string;
  prompt: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, prompt }) => {

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = src;
    const safePrompt = prompt.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 30);
    link.download = `gemini_video_${safePrompt}.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-3xl flex flex-col items-center bg-slate-800/50 p-4 rounded-2xl shadow-2xl border border-slate-700 animate-fade-in-up">
      <video
        src={src}
        controls
        autoPlay
        loop
        className="w-full rounded-lg shadow-lg aspect-video"
      >
        متصفحك لا يدعم وسم الفيديو.
      </video>
      <div className="mt-4 w-full flex flex-col sm:flex-row justify-between items-center gap-4">
         <p className="text-slate-300 text-sm text-center sm:text-right flex-1 truncate" title={prompt}>
           <strong>الفكرة:</strong> {prompt}
         </p>
         <button
          onClick={handleDownload}
          className="px-6 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors duration-300 shadow-md flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 9.707a1 1 0 011.414 0L9 11.086V3a1 1 0 112 0v8.086l1.293-1.379a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          <span>تحميل الفيديو</span>
        </button>
      </div>
       <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default VideoPlayer;
