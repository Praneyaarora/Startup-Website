import { Hero } from '../components/sections/Hero';
import { HighlightsStrip } from '../components/sections/HighlightsStrip';
import { ShowcasePanel } from '../components/sections/ShowcasePanel';
import { Services } from '../components/sections/Services';
import { FeatureSplits } from '../components/sections/FeatureSplits';
import { Process } from '../components/sections/Process';
import { CtaBand } from '../components/sections/CtaBand';
import { useReveal } from '../motion/useReveal';
import { useDocumentTitle } from './useDocumentTitle';

export default function Home() {
  useReveal('home');
  useDocumentTitle('ORBIT STUDIO — Websites, Smart Catalogs & Business AI');
  return (
    <>
      <Hero />
      <HighlightsStrip />
      <Services />
      <ShowcasePanel />
      <FeatureSplits />
      <Process />
      <CtaBand
        title="Ready to make your business easier to run?"
        text="Tell us what you want — a clean website, WhatsApp & Instagram AI, a smart catalog, or an AI tool for your shop."
      />
    </>
  );
}
