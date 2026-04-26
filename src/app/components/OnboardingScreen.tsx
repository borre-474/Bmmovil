import { Wallet, TrendingUp, Shield } from 'lucide-react';
import { useState } from 'react';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const slides = [
  {
    icon: Wallet,
    title: "Toma el control de tu dinero",
    description: "Gestiona tus finanzas personales de manera simple y segura"
  },
  {
    icon: TrendingUp,
    title: "Visualiza tu progreso",
    description: "Monitorea tus ingresos y gastos en tiempo real"
  },
  {
    icon: Shield,
    title: "Seguridad garantizada",
    description: "Tu información financiera protegida en todo momento"
  }
];

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };

  const CurrentIcon = slides[currentSlide].icon;

  return (
    <div className="flex flex-col items-center justify-between h-full px-6 py-12 bg-white">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <div className="w-32 h-32 rounded-full bg-[#F8F9FA] flex items-center justify-center mb-8">
          <CurrentIcon className="w-16 h-16 text-[#292B8E]" strokeWidth={1.5} />
        </div>

        <h1 className="text-[#292B8E] mb-4 px-4">
          {slides[currentSlide].title}
        </h1>

        <p className="text-muted-foreground max-w-sm">
          {slides[currentSlide].description}
        </p>
      </div>

      <div className="w-full">
        <div className="flex justify-center gap-2 mb-8">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? 'w-8 bg-[#FFD900]'
                  : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="w-full py-4 rounded-xl bg-[#44BB74] text-white transition-opacity hover:opacity-90"
        >
          {currentSlide < slides.length - 1 ? 'Siguiente' : 'Comenzar'}
        </button>
      </div>
    </div>
  );
}
