'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

export default function Services({ limit, showViewAll = true, showCTA = true }) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = siteConfig.servicesPage.mainServices;
  const rows = [
    services.slice(0, 2),
    services.slice(2, 5),
    services.slice(5, 7),
  ];

  return (
    <section id="services" ref={sectionRef} className="section-padding bg-[#D6D9DE]">
      <div className="container-custom">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="accent-line-center mb-6" />
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-[#1A1D21] mb-4">
            {siteConfig.servicesPage.heading}
          </h2>
          {siteConfig.servicesPage.intro && (
            <p className="text-[#5C6670] max-w-2xl mx-auto">
              {siteConfig.servicesPage.intro}
            </p>
          )}
        </div>

        {/* Service Cards */}
        <div className="space-y-8">
          {rows.map((row, rowIndex) => {
            const offset = rowIndex === 0 ? 0 : rowIndex === 1 ? 2 : 5;
            return (
              <div
                key={`row-${rowIndex}`}
                className="flex flex-col md:flex-row md:justify-center md:items-stretch gap-8"
              >
                {row.map((service, index) => (
                  <div
                    key={service.title}
                    className={`service-card group bg-white rounded-lg overflow-hidden shadow-lg transition-all duration-700 card-hover flex flex-col h-full w-full md:w-[320px] lg:w-[360px] ${
                      isVisible
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-10'
                    }`}
                    style={{ transitionDelay: `${(offset + index) * 100}ms` }}
                  >
                    {/* Image */}
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1D21]/60 to-transparent" />
                      <h3 className="absolute bottom-4 left-4 right-4 text-xl font-playfair font-bold text-white">
                        {service.title}
                      </h3>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <p className="service-card-description text-[#5C6670] text-sm mb-4">
                        {service.description}
                      </p>
                      <Link
                        href="/contact"
                        className="mt-auto inline-flex items-center text-[#1D2B3A] font-medium text-sm hover:gap-3 transition-all duration-300 gap-2"
                      >
                        Enquire Now
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        {showCTA && (
          <div className={`text-center mt-10 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#1D2B3A] text-white px-8 py-3 rounded font-medium hover:bg-[#15202C] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              Enquire Now
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
