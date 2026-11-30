const IMAGES = [
  "schoolimg.png",
  "schoolfrontimg.jpg",
  "batch2018.jpg",
  "Alapan.jpg",
  "logo.png",
  "houseflag.png",
  "circulerlogo.png",
];

function RotatingRow({ direction = 1, duration = 20 }) {
  return (
    <div className="rotating-row-wrap">
      <div
        className="rotating-row-track"
        style={{
          "--duration": `${duration}s`,
          animationDirection: direction > 0 ? "normal" : "reverse",
        }}
      >
        {IMAGES.map((img, i) => (
          <img
            key={`${img}-${i}`}
            src={`${import.meta.env.BASE_URL}images/${img}`}
            alt={`JNV Msd ${img.replace(/\.[^/.]+$/, "")}`}
            draggable="false"
            className="rotating-img"
          />
        ))}
        {/* duplicated set for seamless loop */}
        {IMAGES.map((img, i) => (
          <img
            key={`dup-${img}-${i}`}
            src={`${import.meta.env.BASE_URL}images/${img}`}
            alt={`JNV Msd ${img.replace(/\.[^/.]+$/, "")} copy`}
            draggable="false"
            className="rotating-img"
          />
        ))}
      </div>
    </div>
  );
}

export default RotatingRow;
