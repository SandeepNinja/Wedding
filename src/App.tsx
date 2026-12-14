import { useEffect, useState } from 'react';
import { GoldDustCanvas } from './components/GoldDustCanvas';
import { HtmlPageBackground } from './components/HtmlPageBackground';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { BlessingAndFamilySection } from './components/BlessingAndFamilySection';
import { CeremoniesSection } from './components/CeremoniesSection';
import { KeepsakeCardsSection } from './components/KeepsakeCardsSection';
import { VenuesFooterSection } from './components/VenuesFooterSection';
import { sufiAudio } from './utils/sufiAudio';

export default function App() {
  const [audioPlaying, setAudioPlaying] = useState(false);

  const handleToggleAudio = async () => {
    const nextState = await sufiAudio.toggle();
    setAudioPlaying(nextState);
  };

  useEffect(() => {
    const unsubscribe = sufiAudio.subscribe(setAudioPlaying);
    void sufiAudio.attemptAutoPlay();
    return () => {
      unsubscribe();
      sufiAudio.stop();
    };
  }, []);

  return (
    <div className="paper-texture relative min-h-screen overflow-x-clip text-[#3a1720]">
      <HtmlPageBackground />
      <GoldDustCanvas />
      <Header audioPlaying={audioPlaying} onToggleAudio={handleToggleAudio} />
      <main className="relative z-20 px-7 sm:px-14 md:px-20">
        <HeroSection />
        <BlessingAndFamilySection />
        <CeremoniesSection />
        <KeepsakeCardsSection />
        <VenuesFooterSection />
      </main>
    </div>
  );
}
