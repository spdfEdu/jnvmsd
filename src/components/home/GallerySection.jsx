import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const IMG_URL = (name) => `${import.meta.env.BASE_URL}images/${name}`;

const GALLERY_IMAGES = [
  { id: 1, src: 'schoolfrontimg.jpg', rotate: -2 },
  { id: 2, src: 'Alapan.jpg', rotate: 3 },
  { id: 3, src: 'batch2018.jpg', rotate: -1 },
  { id: 4, src: 'schoolimg.png', rotate: 2 },
  { id: 5, src: 'houseflag.png', rotate: -3 },
  { id: 6, src: 'circulerlogo.png', rotate: 1 },
];

export default function GallerySection() {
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

    gsap.fromTo(
      el.querySelectorAll('.gallery-img-wrap'),
      { opacity: 0, y: 30, rotate: (i) => (i % 2 === 0 ? -3 : 3) },
      {
        opacity: 1,
        y: 0,
        rotate: 0,
        duration: 0.8,
        stagger: 0.15,
        delay: 0.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => gsap.killTweensOf(el);
  }, []);

  return (
    <section ref={ref} className="relative bg-secondary border-y border-premium py-16 sm:py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-head mb-8 sm:mb-12">
          <div className="section-eyebrow">GALLERY</div>
          <h2 className="section-title">
            Relive the <span className="text-accent italic">Moments.</span>
          </h2>
          <p className="section-desc">
            Snapshots of our journey together.
          </p>
        </div>

        {/* Editorial collage */}
        <div
          className="gallery-collage grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-6"
        >
          {GALLERY_IMAGES.map((img) => (
            <div
              key={img.id}
              className="gallery-img-wrap relative overflow-hidden rounded-xl border border-premium group cursor-pointer"
              style={
                typeof window !== 'undefined' && window.innerWidth < 768
                  ? {}
                  : { transform: `rotate(${img.rotate}deg)` }
              }
            >
              <img
                src={IMG_URL(img.src)}
                alt={`Gallery ${img.id}`}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
                style={{
                  height: typeof window !== 'undefined' && window.innerWidth < 768 ? '260px' : '340px',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e1917]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <span className="font-serif text-base text-primary">
                  JNV Murshidabad
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 text-center">
          <Link to="/gallery" className="premium-btn primary">
            View Gallery <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
