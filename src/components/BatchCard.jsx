const BatchCard = ({ batch, year }) => {
  return (
    <div className="group relative h-[320px] w-full overflow-hidden rounded-xl bg-[#1E1917] cursor-pointer">

      {/* Background Image */}
      <img
        src={`${import.meta.env.BASE_URL}images/batch2018.jpg`}
        alt={`JNV Murshidabad ${batch}`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      {/* Image Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/10 opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Top Information */}
      <div className="absolute top-0 left-0 z-10 flex w-full items-start justify-between p-5">

        <div>
          <p className="text-[10px] font-medium uppercase tracking-[3px] text-white/80">
            JNV MURSHIDABAD
          </p>
        </div>

        <span className="rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[11px] tracking-wider text-white backdrop-blur-sm">
          {year}
        </span>

      </div>

      {/* Bottom Content */}
      <div className="absolute bottom-0 left-0 z-10 w-full p-6">

        <div className="mb-4">

          <p className="mb-2 text-[10px] font-medium uppercase tracking-[3px] text-white/60">
            Alumni Memories
          </p>

          <h3 className="anton text-3xl leading-none text-white transition-transform duration-500 group-hover:translate-x-1 md:text-4xl">
            {batch}
          </h3>

        </div>

        {/* Divider */}
        <div className="mb-4 h-px w-full bg-white/25 transition-colors duration-500 group-hover:bg-white/50" />

        {/* Footer */}
        <div className="flex items-center justify-between">

          <p className="snpro text-xs tracking-wide text-white/70">
            Batch of {year} <span className="mx-1">|</span> JNV Msd
          </p>

          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[1.5px] text-white transition-all duration-300 group-hover:gap-4">

            <span>Explore</span>

            <span className="text-lg leading-none transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>

          </div>

        </div>

      </div>

      {/* Hover Border */}
      <div className="pointer-events-none absolute inset-0 rounded-xl border border-white/0 transition-all duration-500 group-hover:border-white/30" />

    </div>
  );
};

export default BatchCard;