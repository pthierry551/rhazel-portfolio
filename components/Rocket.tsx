'use client';

import { Icon } from './Icon';

/** Back to top: the rocket lifts off and flies up the screen as the page scrolls. */
export function Rocket() {
  const launch = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const icon = e.currentTarget.querySelector('svg');
    if (!icon || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // The footer scrolls away at once, so a copy fixed to the screen makes the trip.
    const { left, top, width, height } = icon.getBoundingClientRect();
    const flyer = icon.cloneNode(true) as SVGElement;
    flyer.setAttribute('class', 'rocket-flyer');
    Object.assign(flyer.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` });
    document.body.append(flyer);
    flyer.animate(
      [
        { transform: 'translateY(0)', easing: 'ease-out' },
        { transform: 'translateY(10px)', offset: 0.15, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)' },
        { transform: `translateY(${-(top + height + 40)}px) scale(1.25)` },
      ],
      { duration: 1200 },
    ).finished.finally(() => flyer.remove());
    icon.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1200 });
  };
  return <a className="rocket" href="#top" onClick={launch}><Icon name="rocket" />Back to top</a>;
}
