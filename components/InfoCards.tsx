
import React from 'react';

interface CardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export const FeatureCard: React.FC<CardProps> = ({ title, description, icon, color }) => (
  <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-lg hover:shadow-xl transition-shadow flex flex-col items-center text-center">
    <div className={`w-16 h-16 rounded-full ${color} flex items-center justify-center mb-4 text-white shadow-inner`}>
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2 text-slate-800">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </div>
);

export const StepCard: React.FC<{ number: number; title: string; text: string }> = ({ number, title, text }) => (
  <div className="flex gap-4 mb-8 items-start group">
    <div className="flex-shrink-0 w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
      {number}
    </div>
    <div>
      <h4 className="text-xl font-semibold mb-1 text-slate-800">{title}</h4>
      <p className="text-slate-600 leading-relaxed">{text}</p>
    </div>
  </div>
);
