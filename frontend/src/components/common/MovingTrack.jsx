import React from 'react';

/**
 * Reusable seamless horizontal marquee track that keeps multi-card sections
 * compact in a single moving row and pauses cleanly on hover or keyboard focus.
 */
export default function MovingTrack({
  items,
  renderItem,
  durationSeconds = 38,
  direction = 'left',
  itemClassName = 'w-[290px] sm:w-[330px] shrink-0 flex',
  keyExtractor = (item, idx) => item.id ?? item.title ?? idx,
}) {
  const animClass =
    direction === 'right' ? 'animate-marquee-right' : 'animate-marquee-left';

  return (
    <div
      className="relative overflow-hidden py-2 [&:hover_.marquee-lane]:[animation-play-state:paused] [&:focus-within_.marquee-lane]:[animation-play-state:paused]"
      style={{
        maskImage:
          'linear-gradient(to right, transparent, black 2%, black 98%, transparent)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent, black 2%, black 98%, transparent)',
      }}
    >
      <div
        className={`marquee-lane flex w-max ${animClass}`}
        style={{ '--marquee-duration': `${durationSeconds}s` }}
      >
        {[false, true].map((isClone) => (
          <div
            key={isClone ? 'clone' : 'primary'}
            aria-hidden={isClone || undefined}
            className="flex shrink-0 items-stretch gap-5 pr-5"
          >
            {items.map((item, idx) => (
              <div
                key={`${isClone ? 'c' : 'p'}-${keyExtractor(item, idx)}`}
                className={itemClassName}
              >
                {renderItem(item, idx, isClone)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
