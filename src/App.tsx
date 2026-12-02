import { useEffect, useState } from 'react';
import { CraftSection } from './components/CraftSection';
import { DotMatrixBackdrop } from './components/DotMatrixBackdrop';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { SandboxSection } from './components/SandboxSection';
import { SectionRail } from './components/SectionRail';
import { TargetCursor } from './components/TargetCursor';
import { WorkSection } from './components/WorkSection';
import type { ToneId } from './data/projects';

const SECTION_IDS = ['intro', 'work', 'sandbox', 'craft'];

export function App() {
  const [tone, setTone] = useState<ToneId>('amber');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('intro');

  useEffect(() => {
    document.documentElement.setAttribute('data-tone', tone);
  }, [tone]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? window.scrollY / total : 0);

      // Determine active section for floating pill & navbar highlight
      const probeY = window.scrollY + window.innerHeight * 0.35;
      let current = 'intro';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative min-h-screen">
      <DotMatrixBackdrop tone={tone} />
      <div className="subtle-grain" aria-hidden="true" />
      <TargetCursor />

      <Navbar
        tone={tone}
        onChangeTone={setTone}
        scrollProgress={scrollProgress}
        activeSection={activeSection}
      />

      <SectionRail activeSection={activeSection} />

      <main className="relative z-10">
        <Hero />
        <WorkSection />
        <SandboxSection tone={tone} />
        <CraftSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
