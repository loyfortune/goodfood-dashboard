
const RatingProgressBar = () => {
  return (
    <section className="
      relative w-full max-w-78.25 h-62.5
      text-white mx-auto
    ">

      {/* Hygiene */}
      <div className="
        absolute top-3 left-[40%]
        -translate-x-1/2
        w-[108.76px] h-[108.76px]
        rounded-full bg-[#6463D6]/80
        flex flex-col items-center justify-center
        text-center z-20
      ">
        <svg
        className="absolute -inset-1.25 w-[calc(100%+10px)]
        h-[calc(100%+10px)] pointer-events-none"
        viewBox="0 0 100 100"
        >
        <circle
            cx="50"
            cy="50"
            r="48"
            fill="none"
            stroke="#6463D6"
            strokeWidth="1"
            strokeDasharray="200 200"
            transform="rotate(270 50 50)"
        />
        </svg>
        <h2 className="text-2xl font-normal">
          85%
        </h2>
        <span className="text-sm">
          Hygiene
        </span>
      </div>

      {/* Food Taste */}
      <div className="
        absolute top-1/2 right-0
        -translate-y-1/2
        w-[168.73px] h-[168.73px]
        rounded-full bg-[#F99C30]
        flex flex-col items-center justify-center
        text-center z-10
      ">
        <svg
        className="absolute -inset-1.75 w-[calc(100%+14px)]
        h-[calc(100%+14px)] pointer-events-none"
        viewBox="0 0 100 100"
        >
        <circle
            cx="50"
            cy="50"
            r="48"
            fill="none"
            stroke="#F99C30"
            strokeWidth="1"
            strokeDasharray="200 200"
            transform="rotate(270 50 50)"
        />
        </svg>
        <h2 className="text-4xl font-normal">
          85%
        </h2>
        <span className="text-base">
          Food Taste
        </span>
      </div>

      {/* Packaging */}
      <div className="
        absolute bottom-2 left-3
        w-[122.35px] h-[122.35px]
        rounded-full bg-[#2FBFDE]
        flex flex-col items-center justify-center
        text-center z-20
      ">
        <svg
        className="absolute -inset-1.5 w-[calc(100%+11px)]
        h-[calc(100%+12px)] pointer-events-none"
        viewBox="0 0 100 100"
        >
        <circle
            cx="50"
            cy="50"
            r="48"
            fill="none"
            stroke="#2FBFDE"
            strokeWidth="1"
            strokeDasharray="200 200"
            transform="rotate(270 50 50)"
        />
        </svg>
        <h2 className="text-3xl font-normal">
          92%
        </h2>
        <span className="text-sm">
          Packaging
        </span>
      </div>

    </section>
  );
};

export default RatingProgressBar;
