
import React from 'react';

interface ErrorDisplayProps {
  message: string;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  return (
    <div className="w-full max-w-2xl p-6 bg-red-900/50 border-2 border-red-500 rounded-xl text-center text-red-200 shadow-lg">
      <h3 className="text-xl font-bold mb-2">حدث خطأ</h3>
      <p>{message}</p>
    </div>
  );
};

export default ErrorDisplay;
