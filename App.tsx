
import React from 'react';
import { Navbar, Section } from './components/Layout';
import { FeatureCard, StepCard } from './components/InfoCards';
import { ChatAssistant } from './components/ChatAssistant';

// Icons as SVG components
const FaceIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 10V11"/><path d="M9 10V11"/><path d="M8 15h8"/><path d="M12 2a10 10 0 1 0 10 10 10 10 0 0 0-10-10Z"/></svg>
);
const FingerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12C2 6.5 6.5 2 12 2s10 4.5 10 10"/><path d="M5 12c0-3.9 3.1-7 7-7s7 3.1 7 7"/><path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4"/><path d="M11 12c0-.6.4-1 1-1s1 .4 1 1v4"/><path d="M12 11c1.1 0 2 .9 2 2v2"/><path d="M14 11c1.1 0 2 .9 2 2v2"/><path d="M12 20c-4.4 0-8-3.6-8-8"/><path d="M16 20c4.4 0 8-3.6 8-8"/></svg>
);
const LockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
);
const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <header className="bg-gradient-to-br from-blue-700 to-indigo-900 text-white py-24">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="inline-block p-2 px-4 bg-white/10 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm border border-white/20">
            Enkelhet möter säkerhet
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">
            Hej då, lösenord. <br /> <span className="text-blue-300">Hej Windows Hello.</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Lär dig hur Microsofts biometriska säkerhet fungerar – pedagogiskt, enkelt och på en och samma sida.
          </p>
          <div className="mt-10 flex justify-center space-x-4">
            <a href="#intro" className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-blue-50 transition-all">Lär dig mer</a>
          </div>
        </div>
      </header>

      {/* Vad är Windows Hello? */}
      <Section id="intro" title="Vad är Windows Hello?">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              Windows Hello är ett personligt och säkert sätt att logga in på dina Windows-enheter. Istället för att komma ihåg krångliga lösenord använder Windows Hello din <strong>biometri</strong> – alltså unika kroppsliga egenskaper – för att bekräfta att du är du.
            </p>
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 flex gap-4">
              <div className="text-blue-600 mt-1"><ShieldIcon /></div>
              <p className="text-blue-800 text-sm italic">
                "Det är som att ha en digital dörrvakt som känner igen ditt ansikte eller ditt fingeravtryck direkt."
              </p>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/window11/600/400" 
              alt="Användare som loggar in" 
              className="rounded-2xl shadow-2xl border-4 border-white"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-slate-100 hidden sm:block">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-bold text-slate-800 uppercase tracking-wider">Verifierad</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Tre sätt att logga in */}
      <Section id="biometri" title="Tre unika nycklar" bg="bg-slate-100">
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            title="Ansiktsigenkänning" 
            description="Använder en speciell infraröd kamera för att skapa en 3D-karta av ditt ansikte. Det fungerar även i mörker!" 
            icon={<FaceIcon />} 
            color="bg-blue-600"
          />
          <FeatureCard 
            title="Fingeravtryck" 
            description="Läser av de unika mönstren på din fingertopp. Snabbare och säkrare än att skriva in 12 tecken." 
            icon={<FingerIcon />} 
            color="bg-indigo-600"
          />
          <FeatureCard 
            title="PIN-kod" 
            description="En lokal backup-kod. Till skillnad från ett lösenord lagras PIN-koden bara på din fysiska enhet." 
            icon={<LockIcon />} 
            color="bg-slate-700"
          />
        </div>
      </Section>

      {/* Hur det fungerar pedagogiskt */}
      <Section id="teknik" title="Så här fungerar magin">
        <div className="space-y-2">
          <StepCard 
            number={1} 
            title="Inskanning" 
            text="När du ställer in Windows Hello första gången tar datorn en 'bild' av ditt ansikte eller finger. Men det sparas inte som en vanlig bild." 
          />
          <StepCard 
            number={2} 
            title="Matematisk Kod" 
            text="Biometriska data görs om till en lång, unik matematisk representation (en algoritm). Denna kod sparas i ett speciellt säkerhetschip i din dator (TPM)." 
          />
          <StepCard 
            number={3} 
            title="Lokal Verifiering" 
            text="Varje gång du loggar in jämför datorn vad kameran ser med den lagrade koden. Eftersom allt sker lokalt på din dator skickas aldrig ditt ansikte upp i 'molnet'." 
          />
          <StepCard 
            number={4} 
            title="Anti-Spoofing" 
            text="Tekniken är smart nog att skilja på ett riktigt ansikte och ett fotografi tack vare infraröd värmestrålning och djupmätning." 
          />
        </div>
      </Section>

      {/* Säkerhetsaspekten */}
      <Section id="sakerhet" title="Varför är det säkrare?" bg="bg-blue-900">
        <div className="text-white grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-blue-300">Lösenord vs. Windows Hello</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="text-red-400 font-bold">✗</span>
                <span>Lösenord kan gissas, stjälas eller glömmas bort.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-red-400 font-bold">✗</span>
                <span>Lösenord skickas ofta över internet till servrar.</span>
              </li>
              <li className="flex gap-3 text-green-400 font-bold">
                <span>✓</span>
                <span className="text-white">Ditt ansikte är unikt för just dig.</span>
              </li>
              <li className="flex gap-3 text-green-400 font-bold">
                <span>✓</span>
                <span className="text-white">Datan lämnar aldrig din fysiska dator.</span>
              </li>
            </ul>
          </div>
          <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-md border border-white/20">
            <h3 className="text-xl font-bold mb-4">Visste du att...</h3>
            <p className="text-blue-100 leading-relaxed">
              Windows Hello använder en teknik som kallas <strong>Trusted Platform Module (TPM)</strong>. Tänk på det som ett litet kassaskåp inuti din dator som bara kan öppnas om den biometriska nyckeln passar perfekt. Inte ens Windows-systemet i sig har direkt tillgång till de råa biometriska bilderna.
            </p>
          </div>
        </div>
      </Section>

      {/* AI Assistant Section */}
      <Section id="frågor" title="Har du fler frågor?">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-1 space-y-4">
            <p className="text-slate-600">
              Använd vår inbyggda assistent för att få svar på specifika frågor om hur du aktiverar Windows Hello, vad som händer om kameran går sönder, eller om det fungerar med glasögon.
            </p>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-500">
              Assistenten drivs av Gemini AI och är specialiserad på Windows-teknik.
            </div>
          </div>
          <div className="md:col-span-2">
            <ChatAssistant />
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="flex justify-center space-x-2 mb-4">
             <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">W</div>
             <span className="font-bold text-white tracking-tight">Windows Hello Guiden</span>
          </div>
          <p className="text-sm">
            Skapad för utbildningsändamål. Inga externa länkar krävs. All information på en sida.
          </p>
          <p className="mt-4 text-xs opacity-50">
            &copy; {new Date().getFullYear()} - Din pedagogiska IT-resurs
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
