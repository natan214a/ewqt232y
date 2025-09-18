import Hero from '@/components/Hero';
import Benefits from '@/components/Benefits';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <main className="flex flex-col items-center w-full">
      <Hero />
      <Benefits />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}