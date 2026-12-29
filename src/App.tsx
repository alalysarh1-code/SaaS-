import { useEffect, useState } from 'react';
import { EMPLOYEES, Lang } from './data/content';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StickyPlatformStack } from './components/StickyPlatformStack';
import { EcosystemMarquee } from './components/EcosystemMarquee';
import { VioletCtaFaqFooter } from './components/VioletCtaFaqFooter';
import {
  AuthOrDemoModal,
  EmployeeDetailModal,
  LegalModal,
  PricingModal,
} from './components/ActionModals';

export default function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [exploreId, setExploreId] = useState<string | null>(null);
  const [authModal, setAuthModal] = useState<{
    mode: 'signin' | 'signup' | 'demo' | 'deploy';
    roleId?: string;
  } | null>(null);
  const [pricingOpen, setPricingOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'en'
        ? 'ENJAZ FORCE — Meet Your AI Digital Workforce'
        : 'ENJAZ FORCE — موظفوك الرقميون. قوة أعمالك القادمة';
  }, [lang]);

  useEffect(() => {
    const sections = document.querySelectorAll('.reveal-section');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      sections.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ar' : 'en'));

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const exploredEmployee = exploreId
    ? EMPLOYEES.find((e) => e.id === exploreId) ?? null
    : null;

  const deployingEmployee = authModal?.roleId
    ? EMPLOYEES.find((e) => e.id === authModal.roleId)
    : undefined;

  return (
    <div className="min-h-screen bg-white text-[#14191D]">
      <Header
        lang={lang}
        onToggleLang={toggleLang}
        onOpenAuth={(mode) => setAuthModal({ mode })}
        onOpenPricing={() => setPricingOpen(true)}
      />

      <main>
        <HeroSection
          lang={lang}
          onStartFree={() => setAuthModal({ mode: 'signup' })}
          onWatchDemo={() => scrollToId('how-it-works')}
          onExploreEmployee={(id) => setExploreId(id)}
        />

        <StickyPlatformStack
          lang={lang}
          onStartFree={() => setAuthModal({ mode: 'signup' })}
          onExploreMarketplace={() => scrollToId('how-it-works')}
          onOpenCrm={() => setAuthModal({ mode: 'demo' })}
        />

        <EcosystemMarquee lang={lang} />
      </main>

      <VioletCtaFaqFooter
        lang={lang}
        onToggleLang={toggleLang}
        onStartFree={() => setAuthModal({ mode: 'signup' })}
        onBookDemo={() => setAuthModal({ mode: 'demo' })}
        onOpenPricing={() => setPricingOpen(true)}
        onOpenLegal={(type) => setLegalModal(type)}
      />

      {exploredEmployee && (
        <EmployeeDetailModal
          lang={lang}
          employee={exploredEmployee}
          onClose={() => setExploreId(null)}
          onDeploy={(id) => {
            setExploreId(null);
            setAuthModal({ mode: 'deploy', roleId: id });
          }}
        />
      )}

      {authModal && (
        <AuthOrDemoModal
          lang={lang}
          mode={authModal.mode}
          selectedRoleName={deployingEmployee?.roleTitle[lang]}
          onClose={() => setAuthModal(null)}
        />
      )}

      {pricingOpen && (
        <PricingModal
          lang={lang}
          onClose={() => setPricingOpen(false)}
          onSelectPlan={() => {
            setPricingOpen(false);
            setAuthModal({ mode: 'demo' });
          }}
        />
      )}

      {legalModal && (
        <LegalModal
          lang={lang}
          type={legalModal}
          onClose={() => setLegalModal(null)}
        />
      )}
    </div>
  );
}
