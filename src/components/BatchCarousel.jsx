import { useEffect, useRef, useState } from "react";
import "./BatchCarousel.css";

const batches = [
  { id: 1, year: "2010", image: "batch2018.jpg" },
  { id: 2, year: "2011", image: "batch2018.jpg" },
  { id: 3, year: "2012", image: "batch2018.jpg" },
  { id: 4, year: "2013", image: "batch2018.jpg" },
  { id: 5, year: "2014", image: "batch2018.jpg" },
  { id: 6, year: "2015", image: "batch2018.jpg" },
  { id: 7, year: "2016", image: "batch2018.jpg" },
  { id: 8, year: "2017", image: "batch2018.jpg" },
  { id: 9, year: "2018", image: "batch2018.jpg" },
  { id: 10, year: "2019", image: "batch2018.jpg" },
];

const BatchCarousel = () => {
  const [rotation, setRotation] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const rotationRef = useRef(0);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const moved = useRef(false);

  const total = batches.length;
  const radius = 205;
  const step = 360 / total;

  // Automatic slow rotation
  useEffect(() => {
    let animationFrame;
    let previousTime = 0;

    const animate = (time) => {
      if (previousTime) {
        const delta = Math.min(time - previousTime, 50);

        if (isPlaying && !dragging.current) {
          rotationRef.current += delta * 0.012;
          setRotation(rotationRef.current);
        }
      }

      previousTime = time;
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isPlaying]);

  // Manual drag / swipe
  const handlePointerDown = (e) => {
    dragging.current = true;
    moved.current = false;
    lastX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragging.current) return;

    const difference = e.clientX - lastX.current;

    if (Math.abs(difference) > 2) {
      moved.current = true;
    }

    rotationRef.current += difference * 0.45;
    lastX.current = e.clientX;

    setRotation(rotationRef.current);
  };

  const handlePointerUp = () => {
    dragging.current = false;
  };

  const toggleRotation = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <section className="batch-gallery">

      {/* Heading */}
      <div className="gallery-heading">
        <span className="gallery-eyebrow">OUR JOURNEY • OUR PEOPLE</span>

        <h2>
          A Circle of <span>Memories.</span>
        </h2>

        <p>
          Ten batches. Countless memories. One family.
        </p>
      </div>

      {/* 3D Carousel */}
      <div className="carousel-stage">

        <div
          className="carousel-scene"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onLostPointerCapture={handlePointerUp}
        >

          <div
            className="carousel-ring"
            style={{
              transform: `translateZ(-${radius}px) rotateY(${rotation}deg)`,
            }}
          >

            {batches.map((batch, index) => (
              <div
                key={batch.id}
                className="carousel-card"
                style={{
                  transform: `rotateY(${index * step}deg) translateZ(${radius}px)`,
                }}
              >

                <img
                  src={`${import.meta.env.BASE_URL}images/${batch.image}`}
                  alt={`JNV Msd batch ${batch.year}`}
                  draggable="false"
                />

                <div className="carousel-card-overlay">
                  <span>BATCH</span>
                  <h3>{batch.year}</h3>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>

      {/* Controls */}
      <div className="gallery-controls">

        <button
          type="button"
          onClick={toggleRotation}
          className="rotation-button"
        >
          <span>{isPlaying ? "Ⅱ" : "▶"}</span>
          {isPlaying ? "PAUSE ROTATION" : "RESUME ROTATION"}
        </button>

        <p>DRAG OR SWIPE TO EXPLORE</p>

      </div>

    </section>
  );
};

export default BatchCarousel;