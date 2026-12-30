'use client';

import { Icon } from './Icon';

/** Back to top: the rocket lifts off as the page scrolls up. */
export function Rocket() {
  const launch = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.currentTarget.querySelector('.icon')?.animate(
      [
        { transform: 'translateY(0)' },
        { transform: 'translateY(8px)', offset: 0.18 },
        { transform: 'translateY(-60vh)', opacity: 1, offset: 0.9 },
        { transform: 'translateY(-70vh)', opacity: 0 },
      ],
      { duration: 1100, easing: 'cubic-bezier(0.6, 0, 0.8, 0.4)' },
    );
  };
  return <a className="rocket" href="#top" onClick={launch}><Icon name="rocket" />Back to top</a>;
}
