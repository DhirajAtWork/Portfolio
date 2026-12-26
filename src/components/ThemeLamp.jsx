import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CORD_TOP_Y = 104; // bottom of the lamp shade
const BASE_CORD_BOTTOM_Y = 166; // resting bottom of pull cord (62px long)

export default function ThemeLamp() {
  const [isLight, setIsLight] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('portfolio-theme') === 'light';
  });

  const lampRef = useRef(null);
  const cordLineRef = useRef(null);
  const beadRef = useRef(null);
  const pullProxy = useRef({ extraY: 0 });
  const dragState = useRef({ active: false, startY: 0, pulled: 0 });

  useEffect(() => {
    const theme = isLight ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [isLight]);

  const applyCordLength = (extraY) => {
    pullProxy.current.extraY = extraY;
    const endY = BASE_CORD_BOTTOM_Y + extraY;
    if (cordLineRef.current) {
      cordLineRef.current.setAttribute('y2', String(endY));
    }
    if (beadRef.current) {
      beadRef.current.setAttribute('cy', String(endY + 4));
    }
  };

  const snapCordBack = (withSway = true) => {
    gsap.to(pullProxy.current, {
      extraY: 0,
      duration: 0.65,
      ease: 'elastic.out(1.2, 0.4)',
      onUpdate: () => applyCordLength(pullProxy.current.extraY),
    });

    if (withSway && lampRef.current) {
      gsap.fromTo(
        lampRef.current,
        { rotation: -2.2 },
        {
          rotation: 0,
          duration: 1.1,
          ease: 'elastic.out(1, 0.35)',
          transformOrigin: 'top center',
        }
      );
    }
  };

  const animatePullAndToggle = () => {
    gsap.killTweensOf(pullProxy.current);
    gsap.to(pullProxy.current, {
      extraY: 28,
      duration: 0.14,
      ease: 'power2.out',
      onUpdate: () => applyCordLength(pullProxy.current.extraY),
      onComplete: () => {
        setIsLight((prev) => !prev);
        snapCordBack(true);
      },
    });
  };

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    gsap.killTweensOf(pullProxy.current);
    dragState.current = { active: true, startY: e.clientY, pulled: 0 };
  };

  const handlePointerMove = (e) => {
    if (!dragState.current.active) return;
    const delta = Math.max(0, Math.min(44, e.clientY - dragState.current.startY));
    dragState.current.pulled = delta;
    applyCordLength(delta);
  };

  const handlePointerUp = () => {
    if (!dragState.current.active) return;
    const { pulled } = dragState.current;
    dragState.current.active = false;

    if (pulled >= 16) {
      setIsLight((prev) => !prev);
      snapCordBack(true);
    } else if (pulled < 5) {
      animatePullAndToggle();
    } else {
      snapCordBack(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      animatePullAndToggle();
    }
  };

  return (
    <div className="pointer-events-none fixed top-0 right-1 z-40 hidden lg:block xl:right-2">
      <div
        ref={lampRef}
        className="pointer-events-auto flex flex-col items-center select-none"
      >
        <button
          type="button"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onKeyDown={handleKeyDown}
          aria-label={`Pull lamp cord to switch to ${isLight ? 'dark' : 'light'} mode`}
          title={`Pull or click to switch to ${isLight ? 'dark' : 'light'} mode`}
          className="group cursor-grab border-0 bg-transparent p-0 focus:outline-none active:cursor-grabbing"
        >
          <svg
            width="76"
            height="220"
            viewBox="0 0 76 220"
            className="overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="lampHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(255, 224, 150, 0.45)" />
                <stop offset="55%" stopColor="rgba(255, 210, 120, 0.14)" />
                <stop offset="100%" stopColor="rgba(255, 210, 120, 0)" />
              </radialGradient>
              <radialGradient id="lampGlow" cx="50%" cy="20%" r="75%">
                <stop offset="0%" stopColor="rgba(255, 224, 150, 0.5)" />
                <stop offset="100%" stopColor="rgba(255, 224, 150, 0)" />
              </radialGradient>
            </defs>

            {/* Ambient halo + warm light cone when light mode is ON; off in dark mode */}
            {isLight && (
              <>
                <circle cx="38" cy="105" r="46" fill="url(#lampHalo)" />
                <polygon
                  points="22,102 54,102 74,186 2,186"
                  fill="url(#lampGlow)"
                />
              </>
            )}

            {/* Hanging wire attached directly to the top edge (y=0) below navbar */}
            <line
              x1="38"
              y1="0"
              x2="38"
              y2="84"
              stroke={isLight ? '#2c282b' : '#9f9791'}
              strokeWidth="1.5"
            />

            {/* Lamp socket */}
            <rect
              x="33"
              y="82"
              width="10"
              height="6"
              rx="1"
              fill="#4D0613"
              stroke={isLight ? 'none' : '#a19892'}
              strokeWidth="0.75"
            />

            {/* Lamp shade */}
            <path
              d="M24 88 L52 88 L60 104 L16 104 Z"
              fill={isLight ? '#18161a' : '#242026'}
              stroke={isLight ? '#4D0613' : '#c8c0b8'}
              strokeWidth="1.5"
            />

            {/* Bulb */}
            <circle
              cx="38"
              cy="105"
              r="5.5"
              fill={isLight ? '#FFE096' : '#575055'}
              stroke={isLight ? '#F5C451' : '#c8c0b8'}
              strokeWidth="1.2"
            />

            {/* Pull cord: y1 stays fixed at 104, y2 stretches directly */}
            <line
              ref={cordLineRef}
              x1="48"
              y1={CORD_TOP_Y}
              x2="48"
              y2={BASE_CORD_BOTTOM_Y}
              stroke={isLight ? '#2c282b' : '#c8c0b8'}
              strokeWidth="1.5"
            />

            {/* Pull bead: cy tracks cord end directly */}
            <circle
              ref={beadRef}
              cx="48"
              cy={BASE_CORD_BOTTOM_Y + 4}
              r="5.5"
              fill="#4D0613"
              stroke="#ECE7E1"
              strokeWidth="1.2"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
