'use client';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { useChromeCode } from './lazy-chrome';
import type { StarPromptWords } from './StarPrompt';
import { canShowStarPrompt, STAR_PROMPT_DELAY_MS } from './star-prompt-storage';
const loadStarPrompt = () => import('./StarPrompt');
export function StarPromptMount({
  repoUrl,
  githubIcon,
  starIcon,
  closeIcon,
  words,
}: {
  repoUrl: string;
  githubIcon: ReactNode;
  starIcon: ReactNode;
  closeIcon: ReactNode;
  words: StarPromptWords;
}) {
  const [closed, setClosed] = useState(false);
  const code = useChromeCode(loadStarPrompt);
  const { request, status } = code;
  const handleClose = useCallback(() => setClosed(true), []);

  useEffect(() => {
    if (closed || status === 'ready' || !canShowStarPrompt()) return;
    let timer: number | null = null;
    const arm = () => {
      if (document.hidden || timer !== null || !canShowStarPrompt()) return;
      timer = window.setTimeout(() => {
        timer = null;
        if (!document.hidden && canShowStarPrompt()) request();
      }, STAR_PROMPT_DELAY_MS);
    };
    const onVisibility = () => {
      if (document.hidden) {
        if (timer !== null) {
          window.clearTimeout(timer);
          timer = null;
        }
      } else {
        arm();
      }
    };
    arm();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      if (timer !== null) window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [closed, request, status]);

  if (closed || !code.Component) return null;
  return (
    <code.Component
      repoUrl={repoUrl}
      githubIcon={githubIcon}
      starIcon={starIcon}
      closeIcon={closeIcon}
      words={words}
      onClose={handleClose}
    />
  );
}
