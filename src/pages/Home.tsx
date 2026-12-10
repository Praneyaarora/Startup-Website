import { Hero } from '../components/sections/Hero';
import { Services } from '../components/sections/Services';
import { TechStack } from '../components/sections/TechStack';
import { Industries } from '../components/sections/Industries';
import { Process } from '../components/sections/Process';
import { FeaturedProjects } from '../components/sections/FeaturedProjects';
import { CtaBand } from '../components/sections/CtaBand';
import { Marquee } from '../components/ui/Marquee';
import { useReveal } from '../motion/useReveal';
import { useDocumentTitle } from './useDocumentTitle';

export default function Home() {
  useReveal('home');
  useDocumentTitle('ORBIT STUDIO — Software, Data & AI Solutions');
  return (
    <>
      <Hero />
      <Marquee
        label="Data intelligence, software engineering, digital solutions, AI and automation"
        items={['Data Intelligence', 'Software Engineering', 'Digital Solutions', 'AI & Automation']}
        speed={70}
      />
      <Services />
      <TechStack />
      <Industries />
      <Process />
      <FeaturedProjects />
      <CtaBand
        title="Have an idea? Let's engineer it."
        text="Tell us about your business and the problem you want to solve. We'll come back with a practical technical approach."
      />
    </>
  );
}
