
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center py-4 w-full">
      <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400">
        مولد الفيديو بالذكاء الاصطناعي
      </h1>
      <p className="mt-2 text-lg text-slate-300">
        حوّل أفكارك إلى فيديوهات مذهلة باستخدام Gemini
      </p>
    </header>
  );
};

export default Header;
