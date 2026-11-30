import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const STORIES = [
  {
    id: 1,
    name: 'Alumni Placeholder One',
    batch: 'Batch 2016',
    role: 'Software Engineer',
    image: null,
    text:
      "JNV Murshidabad didn't just give me an education — it gave me a family. The friendships I made in those hostel corridors still shape who I am today.",
  },
  {
    id: 2,
    name: 'Alumni Placeholder Two',
    batch: 'Batch 2018',
    role: 'Doctor',
    image: null,
    text:
      "The values I learned at JNV — discipline, compassion, and service — have guided me through every challenge in my career. I carry this school with me.",
  },
  {
    id: 3,
    name: 'Alumni Placeholder Three',
    batch: 'Batch 2020',
    role: 'Teacher',
    image: null,
    text:
      "Coming back for the reunion felt like stepping into a memory. The tamarind trees, the assembly ground — everything is still alive in my heart.",
  },
];

export default function AlumniStories() {
  const ref = useRef(null);
  const [current, setCurrent] = useState(0);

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

  const story = STORIES[current];
  const initials = story.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <section ref={ref} className="relative  py-16 sm:py-24 lg:py-32 overflow-hidden">
      {/* Decorative quote mark */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-accent/5 rounded-full blur-[120px] -z-10"
        aria-hidden="true"
      />

      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="section-head text-center mb-10 sm:mb-16">
          <div className="section-eyebrow mx-auto">ALUMNI STORIES</div>
          <h2 className="section-title mb-4">
            Voices from Our <span className="text-accent italic">Family.</span>
          </h2>
          <p className="section-desc">
            Hear what our alumni have to say about their journey, their
            memories, and their bond with JNV.
          </p>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setCurrent((c) => (c === 0 ? STORIES.length - 1 : c - 1))}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-30 story-nav"
            aria-label="Previous story"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => setCurrent((c) => (c === STORIES.length - 1 ? 0 : c + 1))}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-30 story-nav"
            aria-label="Next story"
          >
            <ChevronRight size={18} />
          </button>

          <div
            className="story-card bg-card border border-premium rounded-2xl p-6 sm:p-8 lg:p-12 relative min-h-[320px] sm:min-h-[420px] flex flex-col items-center text-center transition-all duration-500"
          >
            <div className="story-avatar mx-auto relative mb-4 sm:mb-6">
              {story.image ? (
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-20 sm:w-24 h-20 sm:h-24 rounded-full object-cover border-2 border-accent"
                />
              ) : (
                <div className="w-20 sm:w-24 h-20 sm:h-24 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center">
                  <span className="font-serif text-lg sm:text-xl font-bold text-accent">
                    {initials}
                  </span>
                </div>
              )}
              <div className="absolute -bottom-2 -right-2 w-5 h-5 bg-accent rounded-full flex items-center justify-center text-[9px] font-bold text-[#1e1917]">
                "
              </div>
            </div>

            <p className="font-serif text-base sm:text-lg font-medium text-primary leading-relaxed italic mx-auto max-w-xl mb-4 sm:mb-6">
              "{story.text}"
            </p>

            <div className="text-left">
              <span className="font-serif text-lg sm:text-xl font-bold text-primary block">
                {story.name}
              </span>
              <span className="font-sans text-sm text-accent-secondary block mt-1">
                {story.batch} · {story.role}
              </span>
            </div>
          </div>

          {/* Pagination dots */}
          <div className="flex justify-center gap-2 mt-8 sm:mt-12">
            {STORIES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  current === i ? 'bg-accent' : 'bg-secondary/50'
                }`}
                aria-label={`Story ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-16 sm:mt-20 text-center">
          <Link to="/gallery" className="premium-btn outline">
            Read Stories <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
