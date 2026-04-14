import { Header } from '@/shared/components/Header';
import { Footer } from '@/shared/components/Footer';
import { Hero } from '@/modules/portfolio/hero/components/Hero';
import { About } from '@/modules/portfolio/about/components/About';
import { Experience } from '@/modules/portfolio/experience/components/Experience';
import { Projects } from '@/modules/portfolio/projects/components/Projects';
import { Contact } from '@/modules/portfolio/contact/components/Contact';
import { BackToTop } from '@/shared/components/BackToTop';
import { ScrollReveal } from '@/shared/components/ScrollReveal';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ScrollReveal>
          <About />
        </ScrollReveal>
        <ScrollReveal>
          <Experience />
        </ScrollReveal>
        <ScrollReveal>
          <Projects />
        </ScrollReveal>
        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
