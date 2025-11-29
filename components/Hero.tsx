import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TYPING_WORDS } from '../constants';

const Hero: React.FC = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % TYPING_WORDS.length;
      const fullText = TYPING_WORDS[i];

      setText(isDeleting 
        ? fullText.substring(0, text.length - 1) 
        : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 30 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      <style>{`
         @keyframes float {
           0%, 100% { transform: translateY(0) translateX(0); opacity: 0.3; }
           50% { transform: translateY(-20px) translateX(10px); opacity: 0.6; }
         }
         .animate-float {
           animation: float infinite ease-in-out;
         }
       `}</style>

      {/* Background Elements */}
      <div className="absolute inset-0 z-0 w-full h-full pointer-events-none">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        {/* Mask for Grid to fade out at edges/bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50 dark:to-dark"></div>

        {/* Animated Gradient Blobs */}
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[100px] animate-pulse delay-700"></div>
        <div className="absolute top-[20%] left-[30%] w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[80px] animate-pulse delay-1000 hidden md:block"></div>

        {/* Floating Particles */}
        <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => (
                <div 
                    key={i}
                    className="absolute rounded-full bg-gradient-to-r from-primary to-secondary animate-float"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        width: `${Math.random() * 6 + 2}px`,
                        height: `${Math.random() * 6 + 2}px`,
                        animationDuration: `${Math.random() * 8 + 10}s`,
                        animationDelay: `${Math.random() * 5}s`,
                    }}
                ></div>
            ))}
        </div>
      </div>

      <div className="container mx-auto px-6 z-10 text-center md:text-left grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-xl md:text-2xl font-medium text-primary mb-4">Hello, I'm</h2>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Muhammad <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Abdullah Khan
            </span>
          </h1>
          
          <div className="text-2xl md:text-3xl font-mono h-[40px] mb-8 text-gray-600 dark:text-gray-300">
            I am a <span className="border-r-4 border-secondary pr-2">{text}</span>
          </div>
          
          <p className="text-gray-600 dark:text-gray-400 max-w-lg mb-8 text-lg leading-relaxed">
            Specializing in Large Language Models, Computer Vision, and full-stack software development. 
            Building intelligent systems tailored to solve real-world problems.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="#projects" className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-bold shadow-lg hover:shadow-primary/50 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
              View Work <ArrowRight size={20} />
            </a>
            <a href="#contact" className="px-8 py-4 border-2 border-primary/30 hover:border-primary text-gray-800 dark:text-white rounded-full font-bold hover:bg-primary/10 transition-all flex items-center justify-center gap-2">
              Contact Me
            </a>
          </div>
        </div>
        
        {/* Hero Image / Graphic */}
        <div className="hidden md:flex justify-center items-center relative">
          <div className="w-[400px] h-[400px] relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full opacity-20 blur-3xl animate-pulse"></div>
            <div className="relative z-10 w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-darklighter dark:to-dark border border-white/10 rounded-3xl shadow-2xl flex items-center justify-center overflow-hidden backdrop-blur-sm">
                <div className="text-center p-8">
                    <div className="text-6xl mb-4 animate-bounce">🤖</div>
                    <h3 className="text-2xl font-bold mb-2">AI Architect</h3>
                    <p className="text-sm text-gray-500">Transforming data into intelligence</p>
                    <div className="mt-8 grid grid-cols-2 gap-4">
                        <div className="bg-white/50 dark:bg-black/20 p-4 rounded-xl">
                            <div className="font-bold text-primary text-xl">2+</div>
                            <div className="text-xs">Years Exp</div>
                        </div>
                         <div className="bg-white/50 dark:bg-black/20 p-4 rounded-xl">
                            <div className="font-bold text-secondary text-xl">10+</div>
                            <div className="text-xs">Projects</div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-xl animate-float" style={{animationDelay: '1s'}}>
               <span className="text-2xl">🐍</span>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-xl animate-float" style={{animationDelay: '2s'}}>
               <span className="text-2xl">🧠</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;