
import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">W</div>
            <span className="font-bold text-xl tracking-tight text-slate-800">Windows Hello <span className="text-blue-600 font-normal">Guiden</span></span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
            <a href="#intro" className="hover:text-blue-600 transition-colors">Vad är det?</a>
            <a href="#biometri" className="hover:text-blue-600 transition-colors">Tekniken</a>
            <a href="#sakerhet" className="hover:text-blue-600 transition-colors">Säkerhet</a>
            <a href="#frågor" className="hover:text-blue-600 transition-colors">Fråga AI</a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export const Section: React.FC<{ id: string; title: string; children: React.ReactNode; bg?: string }> = ({ id, title, children, bg = "bg-white" }) => {
  return (
    <section id={id} className={`py-20 ${bg} transition-colors duration-500`}>
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-extrabold text-slate-900 mb-8 border-l-4 border-blue-600 pl-4">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
};
