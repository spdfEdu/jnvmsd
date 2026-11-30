const BatchCard = ({ batch, year }) => {
  return (
    <div className="group relative bg-[#F0EDE6] p-2 rounded-lg overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2">

      {/* Image */}
      <div className="relative h-[230px] overflow-hidden rounded-md bg-[#D8D3CA]">

        <img
          src={`${import.meta.env.BASE_URL}images/batch2018.jpg`}
          alt={`JNV Msd ${batch}`}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Year Label */}
        <div className="absolute top-4 left-4 bg-[#F0EDE6] px-3 py-1.5">
          <span className="text-xs font-semibold tracking-wider text-[#1E1917]">
            {year}
          </span>
        </div>

        {/* Arrow */}
        <div className="absolute bottom-4 right-4 h-10 w-10 bg-[#E85D3F] rounded-full flex items-center justify-center text-white transition-transform duration-500 group-hover:rotate-45">
          ↗
        </div>

      </div>

      {/* Content */}
      <div className="px-4 pt-5 pb-4">

        <div className="flex items-center gap-2 mb-3">
          <span className="w-6 h-[2px] bg-[#E85D3F]"></span>
          <p className="text-[10px] uppercase tracking-[2px] text-[#77716A]">
            JNV Murshidabad
          </p>
        </div>

        <div className="flex items-end justify-between">

          <div>
            <h3 className="text-3xl anton text-[#1E1917] leading-none">
              {batch}
            </h3>

            <p className="text-xs mt-2 text-[#77716A] snpro">
              A collection of memories
            </p>
          </div>

          {/* <span className="text-4xl font-light text-[#D5D0C7] leading-none">
            {String(year).slice(-2)}
          </span> */}

        </div>

      </div>

    </div>
  );
};

export default BatchCard;