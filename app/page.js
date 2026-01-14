import Hero from '@/components/hero/Hero';
import Services from '@/components/services/Services';
import Testimonials from '@/components/testimonials/Testimonials';
import { siteConfig } from '@/config/siteConfig';

export default function HomePage() {
  return (
    <>
      <Hero />
      <section id="about" className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <div className="accent-line-center mb-6" />
            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-[#1A1D21] mb-6">
              About Contract Carpentry
            </h2>
            <div className="space-y-5 text-[#5C6670] leading-relaxed">
              {siteConfig.about.content.split('\n\n').map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Services showCTA={true} />
      <Testimonials limit={4} className="pt-8 md:pt-12" />
    </>
  );
}
