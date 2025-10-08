
import React from 'react';

const Welcome: React.FC = () => {
  return (
    <div className="text-center p-8 max-w-3xl animate-fade-in-up">
      <div className="mb-6">
        <span className="text-6xl">🎬</span>
      </div>
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-100">
        أطلق العنان لإبداعك
      </h2>
      <p className="text-slate-300 md:text-lg">
        اكتب وصفًا، فكرة، أو حتى حلمًا في المربع أدناه. سيقوم الذكاء الاصطناعي بتحويل كلماتك إلى مقطع فيديو فريد من نوعه.
      </p>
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

export default Welcome;
