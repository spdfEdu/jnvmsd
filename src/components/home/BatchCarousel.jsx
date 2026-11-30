import { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const IMG_URL = (name) => `${import.meta.env.BASE_URL}images/${name}`;

const BATCHES = [
  { id: 1, year: '2015', label: 'Batch 2015', image: 'schoolfrontimg.jpg' },
  { id: 2, year: '2016', label: 'Batch 2016', image: 'Alapan.jpg' },
  { id: 3, year: '2017', label: 'Batch 2017', image: 'batch2018.jpg' },
  { id: 4, year: '2018', label: 'Batch 2018', image: 'schoolfrontimg.jpg' },
  { id: 5, year: '2019', label: 'Batch 2019', image: 'Alapan.jpg' },
  { id: 6, year: '2020', label: 'Batch 2020', image: 'batch2018.jpg' },
  { id: 7, year: '2021', label: 'Batch 2021', image: 'schoolfrontimg.jpg' },
  { id: 8, year: '2022', label: 'Batch 2022', image: 'Alapan.jpg' },
  { id: 9, year: '2023', label: 'Batch 2023', image: 'batch2018.jpg' },
  { id: 10, year: '2024', label: 'Batch 2024', image: 'schoolfrontimg.jpg' },
];

const TOTAL = BATCHES.length;
const STEP = 360 / TOTAL;

export default function BatchCarouselSection() {
  const sceneRef = useRef(null);
  const ringRef = useRef(null);
  const [rotation, setRotation] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const rotationRef = useRef(0);
  const dragging = useRef(false);
  const lastX = useRef(0);

  // Responsive radius: smaller on mobile to prevent overflow
  const radius = typeof window !== 'undefined' && window.innerWidth < 768 ? 180 : 260;

  const frontIndex = useCallback(() => {
    const norm = ((rotationRef.current % 360) + 360) % 360;
    const index = Math.round((360 - norm) / STEP) % TOTAL;
    return index < 0 ? index + TOTAL : index;
  }, []);

  useEffect(() => {
    let frame;
    let prevTime = 0;

    const animate = (time) => {
      if (prevTime) {
        const delta = Math.min(time - prevTime, 50);
        if (isPlaying && !dragging.current) {
          rotationRef.current += delta * 0.015;
          setRotation(rotationRef.current);
          setActiveIndex(frontIndex());
        }
      }
      prevTime = time;
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isPlaying, frontIndex]);

  const rotateTo = useCallback((deg) => {
    rotationRef.current = deg;
    setRotation(deg);
    setActiveIndex(frontIndex());
  }, [frontIndex]);

  const handlePointerDown = (e) => {
    dragging.current = true;
    lastX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsPlaying(false);
  };

  const handlePointerMove = (e) => {
    if (!dragging.current) return;
    const diff = e.clientX - lastX.current;
    rotationRef.current += diff * 0.4;
    lastX.current = e.clientX;
    setRotation(rotationRef.current);
  };

  const handlePointerUp = () => {
    dragging.current = false;
    const norm = ((rotationRef.current % 360) + 360) % 360;
    const nearest = Math.round(norm / STEP) * STEP;
    rotateTo(nearest);
    setIsPlaying(true);
  };

  const prev = () => rotateTo(rotationRef.current + STEP);
  const next = () => rotateTo(rotationRef.current - STEP);

  // Responsive card dimensions
  const cardW = typeof window !== 'undefined' && window.innerWidth < 768 ? 120 : 150;
  const cardH = typeof window !== 'undefined' && window.innerWidth < 768 ? 160 : 200;

  return (
    <section className="relative text-primary pt-16 sm:pt-20 pb-20 sm:pb-24">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-head mb-8 sm:mb-12">
          <div className="section-eyebrow">
            OUR BATCHES
          </div>
          <h2 className="section-title">
            A Circle of <span className="text-accent italic">Memories.</span>
          </h2>
          <p className="section-desc">
            Ten batches. Countless memories. One family.
          </p>
        </div>

        <div className="carousel-wrapper relative">
          <div
            ref={sceneRef}
            className="carousel-scene"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onLostPointerCapture={handlePointerUp}
            style={{ touchAction: 'none' }}
          >
            <div
              ref={ringRef}
              className="carousel-ring"
              style={{
                transform: `translateZ(${-radius}px) rotateY(${rotation}deg)`,
              }}
            >
              {BATCHES.map((batch, index) => {
                const angle = index * STEP;
                return (
                  <div
                    key={batch.id}
                    className="carousel-card"
                    style={{
                      width: `${cardW}px`,
                      height: `${cardH}px`,
                      left: `calc(50% - ${cardW / 2}px)`,
                      top: `calc(50% - ${cardH / 2}px)`,
                      transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                    }}
                  >
                    <div className="carousel-card-face">
                      <img
                        src={IMG_URL(batch.image)}
                        alt={`JNV Murshidabad ${batch.year}`}
                        className="carousel-img"
                        loading="lazy"
                        draggable="false"
                      />
                      <div className="carousel-overlay">
                        <span className="font-display text-[9px] sm:text-[10px] tracking-widest text-secondary uppercase mb-1 block">
                          JNV MURSHIDABAD
                        </span>
                        <span className="font-serif text-xl sm:text-2xl font-bold text-primary block">
                          {batch.year}
                        </span>
                        <span className="text-[10px] sm:text-xs text-accent-secondary font-sans mt-1">
                          {batch.label}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation controls */}
          <div className="absolute inset-0 flex items-center justify-between pointer-events-none px-3 sm:px-4 z-20">
            <button
              type="button"
              onClick={prev}
              className="pointer-events-auto batch-nav-btn"
              aria-label="Previous batch"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={next}
              className="pointer-events-auto batch-nav-btn"
              aria-label="Next batch"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Active indicator dots */}
          <div className="flex justify-center gap-2 mt-8 sm:mt-10">
            {BATCHES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => rotateTo(i * STEP)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  activeIndex === i
                    ? 'bg-accent'
                    : 'bg-secondary/50'
                }`}
                aria-label={`Go to batch ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-12 sm:mt-16 text-center">
          <Link to="/batches" className="premium-btn primary">
            Explore All Batches <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
