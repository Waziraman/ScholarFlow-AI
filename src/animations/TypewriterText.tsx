import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface TypewriterTextProps {
  /** Single phrase (mode="once") or list of phrases to cycle through (mode="loop") */
  phrases: readonly string[];
  mode?: 'loop' | 'once';
  typingSpeedMs?: number;
  deletingSpeedMs?: number;
  pauseMs?: number;
  className?: string;
  caretClassName?: string;
}

export function TypewriterText({
  phrases,
  mode = 'loop',
  typingSpeedMs = 38,
  deletingSpeedMs = 22,
  pauseMs = 2400,
  className = '',
  caretClassName = 'bg-[#38BDF8]',
}: TypewriterTextProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: mode === 'once', amount: 0.25 });

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const safePhrases = phrases.length > 0 ? phrases : [''];
  const currentPhrase = safePhrases[phraseIndex % safePhrases.length] ?? '';

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;

    if (mode === 'once') {
      if (charCount >= currentPhrase.length) return;
      const timer = window.setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, typingSpeedMs);
      return () => window.clearTimeout(timer);
    }

    // Loop mode
    if (!isDeleting && charCount < currentPhrase.length) {
      const timer = window.setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, typingSpeedMs);
      return () => window.clearTimeout(timer);
    }

    if (!isDeleting && charCount === currentPhrase.length) {
      const timer = window.setTimeout(() => {
        setIsDeleting(true);
      }, pauseMs);
      return () => window.clearTimeout(timer);
    }

    if (isDeleting && charCount > 0) {
      const timer = window.setTimeout(() => {
        setCharCount((prev) => prev - 1);
      }, deletingSpeedMs);
      return () => window.clearTimeout(timer);
    }

    // Finished deleting -> advance to next phrase
    const timer = window.setTimeout(() => {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % safePhrases.length);
    }, 260);
    return () => window.clearTimeout(timer);
  }, [
    prefersReducedMotion,
    isInView,
    mode,
    charCount,
    isDeleting,
    currentPhrase,
    safePhrases.length,
    typingSpeedMs,
    deletingSpeedMs,
    pauseMs,
  ]);

  const visibleText = prefersReducedMotion
    ? currentPhrase
    : currentPhrase.slice(0, charCount);

  const showCaret =
    !prefersReducedMotion && (mode === 'loop' || charCount < currentPhrase.length);

  return (
    <span ref={containerRef} className={`inline ${className}`}>
      <span className="sr-only">{safePhrases.join(' ')}</span>
      <span aria-hidden="true">
        {visibleText}
        {showCaret ? (
          <span
            className={`typewriter-caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] align-baseline ${caretClassName}`}
          />
        ) : null}
      </span>
    </span>
  );
}
