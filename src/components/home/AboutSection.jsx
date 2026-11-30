import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const IMG_URL = (name) => `${import.meta.env.BASE_URL}images/${name}`;

export default function AboutSection() {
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
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] bg-accent/10 rounded-full blur-[100px]"
          aria-hidden="true"
        />
      </div>

      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Image side */}
          <div className="lg:col-span-6 order-2 lg:order-1 relative mb-8 sm:mb-0">
            <div className="relative h-[360px] sm:h-[450px] lg:h-[600px] rounded-xl overflow-hidden border border-premium shadow-2xl">
              <img
                src={IMG_URL('schoolfrontimg.jpg')}
                alt="JNV Murshidabad campus"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#28201c]/90 to-transparent" />
              <div className="absolute bottom-6 left-6 z-10">
                <span className="font-display text-accent text-xs tracking-widest uppercase">
                  JNV Murshidabad
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-primary mt-1">
                  West Bengal, India
                </h3>
              </div>
            </div>
          </div>

          {/* Content side */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center lg:pl-12">
            <div className="section-eyebrow mb-4">
              ABOUT JNV MURSHIDABAD
            </div>
            <h2 className="section-title mb-6">
              More Than a <span className="text-accent italic">School.</span>
            </h2>
            <p className="section-desc mb-8 sm:mb-10">
              A place where dreams take flight, friendships last forever, and
              values shape a better tomorrow.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
              <div className="p-4 sm:p-6 bg-card border border-premium rounded-xl">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-accent block leading-none">
                  17
                </span>
                <span className="font-sans text-[10px] sm:text-xs text-secondary uppercase tracking-widest mt-1 sm:mt-2 block">
                  Batches
                </span>
              </div>
              <div className="p-4 sm:p-6 bg-card border border-premium rounded-xl">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-accent block leading-none">
                  1000+
                </span>
                <span className="font-sans text-[10px] sm:text-xs text-secondary uppercase tracking-widest mt-1 sm:mt-2 block">
                  Alumni
                </span>
              </div>
              <div className="p-4 sm:p-6 bg-card border border-premium rounded-xl">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-accent block leading-none">
                  1
                </span>
                <span className="font-sans text-[10px] sm:text-xs text-secondary uppercase tracking-widest mt-1 sm:mt-2 block">
                  Family
                </span>
                <span className="font-sans text-[10px] text-secondary mt-1 block leading-tight">
                  Lifetime Bond
                </span>
              </div>
            </div>

            <Link to="/about" className="premium-btn primary inline-block">
              Know More <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
