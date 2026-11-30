import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const IMG_URL = (name) => `${import.meta.env.BASE_URL}images/${name}`;

export default function ReunionSection() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        ease: 'power3.out',
      }
    );
    return () => gsap.killTweensOf(el);
  }, []);

  return (
    <section ref={ref} className="relative border-y border-premium py-16 sm:py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Content side */}
          <div className="lg:col-span-6 order-2 lg:order-1 mb-8 sm:mb-0">
            <div className="section-eyebrow mb-4">
              UPCOMING EVENT
            </div>
            <h2 className="section-title mb-6">
              Reunion <span className="text-accent italic">2026.</span>
            </h2>

            <div className="space-y-5 sm:space-y-6 mb-8 sm:mb-10">
              <div className="flex items-start gap-4">
                <span className="font-display text-accent text-xs tracking-widest uppercase mt-0.5">
                  Date
                </span>
                <p className="font-sans text-sm text-primary leading-relaxed">
                  November 2026
                </p>
              </div>
              <div className="flex items-start gap-4">
                <span className="font-display text-accent text-xs tracking-widest uppercase mt-0.5">
                  Location
                </span>
                <p className="font-sans text-sm text-primary leading-relaxed">
                  JNV Murshidabad, West Bengal
                </p>
              </div>
              <div className="flex items-start gap-4">
                <span className="font-display text-accent text-xs tracking-widest uppercase mt-0.5">
                  Occasion
                </span>
                <p className="font-sans text-sm text-primary leading-relaxed">
                  Alumni Meet 2026
                </p>
              </div>
            </div>

            <p className="text-secondary leading-relaxed mb-8 sm:mb-10 max-w-lg">
              Some memories deserve to be relived. Some friendships deserve
              another beginning.
            </p>

            <Link to="/reunion-2026" className="premium-btn primary">
              Register Now <ChevronRight size={18} />
            </Link>
          </div>

          {/* Image side */}
          <div className="lg:col-span-6 order-1 lg:order-2 relative h-[360px] sm:h-[450px] lg:h-[600px]">
            <div className="relative w-full h-full rounded-xl overflow-hidden border border-premium shadow-2xl transform rotate-[-2deg] sm:rotate-0 lg:rotate-0">
              <img
                src={IMG_URL('Alapan.jpg')}
                alt="Reunion 2026 poster"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#1e1917]/60" />
              <div className="absolute bottom-6 left-6 z-10 flex flex-col">
                <span className="font-display text-accent text-xs tracking-widest uppercase">
                  Save the Date
                </span>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-primary mt-1 leading-tight">
                  Reunion 2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
