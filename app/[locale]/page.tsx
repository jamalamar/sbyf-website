import Hero from '@/components/home/Hero';
import Features from '@/components/home/Features';
import ProcessOverview from '@/components/home/ProcessOverview';
import Testimonials from '@/components/home/Testimonials';
import CTASection from '@/components/home/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <ProcessOverview />
      <Testimonials />
      <CTASection />
    </>
  );
}