import React from 'react';

// Infinite scrolling marquee. Duplicates its items so the loop is seamless.
// Pass `reverse` to scroll the other way, and `tilt` (deg) for a diagonal ribbon.
const Marquee = ({
  items = [],
  reverse = false,
  duration = 22,
  tilt = 0,
  bg = 'bg-accent',
  text = 'text-white',
  className = '',
}) => {
  const sequence = [...items, ...items];

  return (
    <div
      className={`relative w-[140%] -ml-[20%] overflow-hidden py-4 md:py-6 ${bg} ${text} marquee-paused ${className}`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <div
        className="flex w-max animate-marquee"
        style={{
          '--marquee-duration': `${duration}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
        aria-hidden="true"
      >
        {sequence.map((item, i) => (
          <span
            key={i}
            className="flex items-center text-2xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight whitespace-nowrap px-6"
          >
            {item}
            <span className="px-6 text-xl md:text-3xl opacity-70">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
