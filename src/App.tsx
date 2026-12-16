import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { CommunicationChallenges } from './components/sections/CommunicationChallenges';
import { AboutArk } from './components/sections/AboutArk';
import { Approach } from './components/sections/Approach';
import { Services } from './components/sections/Services';
import { WhyArk } from './components/sections/WhyArk';
import { Industries } from './components/sections/Industries';
import { SelectedWork } from './components/sections/SelectedWork';
import { ContactCTA } from './components/sections/ContactCTA';
import {
  ScrollProgressLine,
  ScrollMarqueeRibbon,
  EditorialIntro,
  EditorialCursor,
} from './components/motion/MotionPrimitives';
import { ScopeBuilderDrawer } from './components/ui/ScopeBuilderDrawer';
import { CaseStudyDrawer } from './components/ui/CaseStudyDrawer';
import { SERVICE_CATALOGUE, type CaseStudy } from './data/homeContent';

const SCOPE_IDS_KEY = 'ark_scope_services';
const SCOPE_CONTEXT_KEY = 'ark_scope_context';

export function App() {
  const [scopeOpen, setScopeOpen] = useState(false);
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [caseBriefTopic, setCaseBriefTopic] = useState('');

  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SCOPE_IDS_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [scopeContext, setScopeContext] = useState<string>(() => {
    try {
      return localStorage.getItem(SCOPE_CONTEXT_KEY) ?? '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SCOPE_IDS_KEY, JSON.stringify(selectedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [selectedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(SCOPE_CONTEXT_KEY, scopeContext);
    } catch {
      // ignore storage quota errors
    }
  }, [scopeContext]);

  const selectedServiceNames = useMemo(
    () => SERVICE_CATALOGUE.filter((s) => selectedIds.includes(s.id)).map((s) => s.name),
    [selectedIds]
  );

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    // Let mobile/touch devices use native 120Hz/60Hz momentum scrolling; use crisp Lenis lerp on desktop wheel
    if (prefersReduced || isTouch) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      anchors: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleContinueToContact = () => {
    setScopeOpen(false);
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  const handleDiscussBrief = (clientName: string) => {
    setCaseBriefTopic(clientName);
    setActiveCase(null);
    setTimeout(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }, 200);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FCFBF8] text-[#191A1A] flex flex-col">
        <EditorialCursor />
        <EditorialIntro />
        <ScrollProgressLine />
        <Navbar selectedCount={selectedIds.length} onOpenScope={() => setScopeOpen(true)} />
        <main className="flex-1">
          <Hero />
          <ScrollMarqueeRibbon />
          <CommunicationChallenges />
          <AboutArk />
          <Approach />
          <Services
            onOpenScope={() => setScopeOpen(true)}
            selectedCount={selectedIds.length}
          />
          <WhyArk />
          <Industries />
          <ScrollMarqueeRibbon direction="right" />
          <SelectedWork onSelectCase={(cs) => setActiveCase(cs)} />
          <ContactCTA
            selectedServiceNames={selectedServiceNames}
            scopeContext={scopeContext}
            caseBriefTopic={caseBriefTopic}
            onOpenScope={() => setScopeOpen(true)}
          />
        </main>
        <Footer />

        <ScopeBuilderDrawer
          open={scopeOpen}
          onClose={() => setScopeOpen(false)}
          selectedIds={selectedIds}
          onToggleService={toggleService}
          onClear={() => setSelectedIds([])}
          contextNote={scopeContext}
          onContextChange={setScopeContext}
          onContinueToContact={handleContinueToContact}
        />

        <CaseStudyDrawer
          caseStudy={activeCase}
          onClose={() => setActiveCase(null)}
          onDiscussBrief={handleDiscussBrief}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
