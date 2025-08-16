import { useState, useEffect } from "react";
import { Smartphone, ArrowRight, Zap } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStep(1), 500);
    const timer2 = setTimeout(() => setCurrentStep(2), 1500);
    const timer3 = setTimeout(() => setCurrentStep(3), 2500);
    const timer4 = setTimeout(() => setCurrentStep(4), 3500);
    const timer5 = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500);
    }, 4500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-500 ${
      isVisible ? 'opacity-100' : 'opacity-0'
    }`}>
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100">
        {/* Floating Circles Animation */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Large Background Circles */}
          <div className={`absolute top-20 left-10 w-32 h-32 rounded-full bg-gradient-to-br from-sky-200/40 to-blue-300/40 transition-all duration-1000 ${
            currentStep >= 1 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`} style={{ animationDelay: '0s' }}></div>
          
          <div className={`absolute top-40 right-20 w-24 h-24 rounded-full bg-gradient-to-br from-gray-200/50 to-gray-300/50 transition-all duration-1000 ${
            currentStep >= 1 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`} style={{ animationDelay: '0.2s' }}></div>
          
          <div className={`absolute bottom-40 left-20 w-20 h-20 rounded-full bg-gradient-to-br from-sky-300/60 to-blue-400/60 transition-all duration-1000 ${
            currentStep >= 2 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`} style={{ animationDelay: '0.4s' }}></div>
          
          <div className={`absolute bottom-20 right-10 w-28 h-28 rounded-full bg-gradient-to-br from-gray-100/40 to-gray-200/40 transition-all duration-1000 ${
            currentStep >= 2 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`} style={{ animationDelay: '0.6s' }}></div>
          
          <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-sky-400/70 to-blue-500/70 transition-all duration-1000 ${
            currentStep >= 3 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`} style={{ animationDelay: '0.8s' }}></div>

          {/* Smaller Floating Circles */}
          <div className={`absolute top-32 right-1/3 w-12 h-12 rounded-full bg-gradient-to-br from-sky-200/60 to-blue-300/60 transition-all duration-800 ${
            currentStep >= 1 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`} style={{ animationDelay: '1s' }}></div>
          
          <div className={`absolute bottom-32 left-1/3 w-8 h-8 rounded-full bg-gradient-to-br from-gray-300/50 to-gray-400/50 transition-all duration-800 ${
            currentStep >= 2 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`} style={{ animationDelay: '1.2s' }}></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-8 max-w-md mx-auto">
        {/* Logo Animation */}
        <div className={`transition-all duration-1000 ${
          currentStep >= 1 ? 'scale-100 opacity-100 translate-y-0' : 'scale-50 opacity-0 translate-y-8'
        }`}>
          <div className="flex items-center justify-center mb-8">
            <div className="relative">
              {/* Main Logo Circle */}
              <div className="w-20 h-20 bg-gradient-to-br from-sky-400 via-sky-500 to-blue-600 rounded-2xl shadow-2xl flex items-center justify-center transform rotate-3">
                <Smartphone className="w-10 h-10 text-white" />
              </div>
              
              {/* Animated Ring */}
              <div className={`absolute inset-0 w-20 h-20 border-4 border-sky-300/50 rounded-2xl transition-all duration-1000 ${
                currentStep >= 2 ? 'scale-125 opacity-0' : 'scale-100 opacity-100'
              }`}></div>
            </div>
          </div>
        </div>

        {/* App Name Animation */}
        <div className={`transition-all duration-1000 delay-300 ${
          currentStep >= 2 ? 'scale-100 opacity-100 translate-y-0' : 'scale-75 opacity-0 translate-y-4'
        }`}>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-700 bg-clip-text text-transparent mb-4">
            Remitly
          </h1>
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Zap className="w-5 h-5 text-sky-500" />
            <p className="text-lg text-gray-700 font-medium">Mobile Banking Made Simple</p>
            <Zap className="w-5 h-5 text-sky-500" />
          </div>
        </div>

        {/* Features Animation */}
        <div className={`transition-all duration-1000 delay-700 ${
          currentStep >= 3 ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-6'
        }`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <ArrowRight className="w-6 h-6 text-sky-600" />
              </div>
              <p className="text-sm text-gray-600 font-medium">Instant Transfers</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Smartphone className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-sm text-gray-600 font-medium">Mobile First</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Zap className="w-6 h-6 text-indigo-600" />
              </div>
              <p className="text-sm text-gray-600 font-medium">Lightning Fast</p>
            </div>
          </div>
        </div>

        {/* Loading Animation */}
        <div className={`transition-all duration-1000 delay-1000 ${
          currentStep >= 4 ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
        }`}>
          <div className="flex justify-center items-center space-x-2">
            <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
          <p className="text-sm text-gray-500 mt-4">Initializing secure connection...</p>
        </div>
      </div>

      {/* Responsive Design for Mobile */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}