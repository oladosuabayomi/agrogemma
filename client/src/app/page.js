import Nav from '@/components/landing/Nav';
import Hero from '@/components/landing/Hero';
import Problem from '@/components/landing/Problem';
import HowItWorks from '@/components/landing/HowItWorks';
import Features from '@/components/landing/Features';
import TechSection from '@/components/landing/TechSection';
import DemoPreview from '@/components/landing/DemoPreview';
import CTAFooter from '@/components/landing/CTAFooter';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-mint-50">
      <Nav />
      <Hero />
      <Problem />
      <HowItWorks />
      <Features />
      <TechSection />
      <DemoPreview />
      <CTAFooter />
    </main>
  );
}
