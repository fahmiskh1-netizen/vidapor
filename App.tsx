
import React, { useState, useCallback } from 'react';
import { generateVideoFromPrompt } from './services/geminiService';
import Header from './components/Header';
import PromptInput from './components/PromptInput';
import Loader from './components/Loader';
import VideoPlayer from './components/VideoPlayer';
import ErrorDisplay from './components/ErrorDisplay';
import Welcome from './components/Welcome';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessages, setLoadingMessages] = useState<string[]>([]);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const updateLoadingMessage = useCallback((message: string) => {
    setLoadingMessages(prev => [...prev, message]);
  }, []);

  const handleGenerateVideo = async () => {
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setVideoUrl(null);
    setError(null);
    setLoadingMessages(['🚀 بدء عملية إنشاء الفيديو...']);

    try {
      const videoBlob = await generateVideoFromPrompt(prompt, updateLoadingMessage);
      const url = URL.createObjectURL(videoBlob);
      setVideoUrl(url);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
      setLoadingMessages([]);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-slate-900 text-white overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-900/50 via-slate-900 to-purple-900/50 animate-gradient-xy"></div>
      <div className="relative z-10 flex flex-col items-center justify-between min-h-screen p-4 md:p-8">
        <Header />

        <main className="flex-grow flex flex-col items-center justify-center w-full max-w-4xl px-4 text-center">
          {isLoading ? (
            <Loader messages={loadingMessages} />
          ) : error ? (
            <ErrorDisplay message={error} />
          ) : videoUrl ? (
            <VideoPlayer src={videoUrl} prompt={prompt} />
          ) : (
             <Welcome />
          )}
        </main>
        
        <div className="w-full max-w-4xl mt-auto pt-8">
          <PromptInput
            prompt={prompt}
            setPrompt={setPrompt}
            onSubmit={handleGenerateVideo}
            isLoading={isLoading}
          />
        </div>
      </div>
       <style>{`
          @keyframes gradient-xy {
              0%, 100% {
                  background-size: 400% 400%;
                  background-position: 0% 50%;
              }
              50% {
                  background-size: 200% 200%;
                  background-position: 100% 50%;
              }
          }
          .animate-gradient-xy {
              animation: gradient-xy 15s ease infinite;
          }
      `}</style>
    </div>
  );
};

export default App;
