import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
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
import { CinematicIntro } from './components/motion/CinematicIntro';
import { MotionDebugOverlay } from './components/motion/MotionDebugOverlay';
import { SERVICE_CATALOGUE, type CaseStudy } from './data/homeContent';
import { initCoordinatedScroll } from './lib/scrollEngine';

const ScopeBuilderDrawer = lazy(() =>
  import('./components/ui/ScopeBuilderDrawer').then((m) => ({ default: m.ScopeBuilderDrawer }))
);
const CaseStudyDrawer = lazy(() =>
  import('./components/ui/CaseStudyDrawer').then((m) => ({ default: m.CaseStudyDrawer }))
);

const SCOPE_IDS_KEY = 'ark_scope_services';
const SCOPE_CONTEXT_KEY = 'ark_scope_context';

export function App() {
  const [scopeOpen, setScopeOpen] = useState(false);
  const [scopeMounted, setScopeMounted] = useState(false);
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [caseMounted, setCaseMounted] = useState(false);
  const [caseBriefTopic, setCaseBriefTopic] = useState('');

  const openScope = () => {
    setScopeMounted(true);
    setScopeOpen(true);
  };

  const openCase = (cs: CaseStudy) => {
    setCaseMounted(true);
    setActiveCase(cs);
  };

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

  // Single coordinated Lenis + GSAP ScrollTrigger loop
  useEffect(() => {
    return initCoordinatedScroll();
  }, []);

  const selectedServiceNames = useMemo(
    () => SERVICE_CATALOGUE.filter((s) => selectedIds.includes(s.id)).map((s) => s.name),
    [selectedIds]
  );

  const toggleService = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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
        <CinematicIntro />
        {import.meta.env.DEV && <MotionDebugOverlay />}
        <Navbar selectedCount={selectedIds.length} onOpenScope={openScope} />
        <main className="flex-1">
          <Hero />
          <CommunicationChallenges />
          <AboutArk />
          <Approach />
          <Services
            onOpenScope={openScope}
            selectedCount={selectedIds.length}
          />
          <WhyArk />
          <Industries />
          <SelectedWork onSelectCase={openCase} />
          <ContactCTA
            selectedServiceNames={selectedServiceNames}
            scopeContext={scopeContext}
            caseBriefTopic={caseBriefTopic}
            onOpenScope={openScope}
          />
        </main>
        <Footer />

        <Suspense fallback={null}>
          {scopeMounted && (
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
          )}

          {caseMounted && (
            <CaseStudyDrawer
              caseStudy={activeCase}
              onClose={() => setActiveCase(null)}
              onDiscussBrief={handleDiscussBrief}
            />
          )}
        </Suspense>
      </div>
    </MotionConfig>
  );
}

export default App;
