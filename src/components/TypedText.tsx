import React, { useEffect, useRef } from 'react';
import Typed from 'typed.js';

interface TypedTextProps {
  strings: string[];
  typeSpeed?: number;
  backSpeed?: number;
  loop?: boolean;
}

export default function TypedText({ strings, typeSpeed = 60, backSpeed = 35, loop = true }: TypedTextProps) {
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!el.current) return;

    const typed = new Typed(el.current, {
      strings,
      typeSpeed,
      backSpeed,
      loop,
      backDelay: 1600,
      showCursor: true,
      cursorChar: '▋',
    });

    return () => {
      typed.destroy();
    };
  }, [strings, typeSpeed, backSpeed, loop]);

  return <span ref={el} className="text-cyan-400 font-mono font-semibold" />;
}
