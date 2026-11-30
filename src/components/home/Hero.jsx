import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ChevronDown } from 'lucide-react';

const IMG_URL = (name) => `${import.meta.env.BASE_URL}images/${name}`;

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
      }
    );

    gsap.fromTo(
      el.querySelectorAll('.hero-fade'),
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        delay: 0.2,
        ease: 'power3.out',
      }
    );

    return () => gsap.killTweensOf(el);
  }, []);

  return (
    <section
      ref={ref}
      className="relative w-full min-h-[70svh] sm:min-h-[80svh] overflow-hidden flex items-center justify-center text-primary"
      aria-label="Hero"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={IMG_URL('schoolfrontimg.jpg')}
          alt="JNV Murshidabad school building"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        {/* Sophisticated dark overlay, heavier on the left */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#1e1917]/60 via-[#1e1917]/30 to-transparent" />
        <div className="absolute inset-0 z-10 bg-[#1e1917]/50" />
      </div>

      <div className="relative z-20 w-full px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-12 sm:pb-20 max-w-[1300px] mx-auto">
        <div className="max-w-2xl">
          <div className="hero-fade">
            <p className="font-display text-accent text-[10px] sm:text-xs tracking-widest uppercase mb-3 sm:mb-4 leading-none">
              ONCE A NAVODAYAN, ALWAYS A NAVODAYAN
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-primary mb-4 sm:mb-6 tracking-tight">
              Welcome Home,{' '}
              <span className="text-accent italic">Navodayans.</span>
            </h1>
          </div>
          <div className="hero-fade">
            <p className="text-secondary text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 max-w-lg">
              Come here to Learn, Go out to Serve.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <Link
                to="/reunion-2026"
                className="premium-btn primary sm:px-6 sm:py-1"
              >
                Reunion 2026 <ChevronDown size={16} />
              </Link>
              <Link
                to="/batches"
                className="premium-btn outline sm:px-6 sm:py-1"
              >
                Explore More <ChevronDown size={16} />
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator - only show on screens tall enough */}
        <div className="hero-fade hidden sm:block absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-secondary text-[10px] tracking-widest uppercase opacity-60">
            scroll
          </span>
          <div className="w-px h-5 bg-secondary rounded-full" />
        </div>
      </div>
    </section>
  );
}
