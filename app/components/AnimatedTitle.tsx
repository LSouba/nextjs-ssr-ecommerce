'use client';

import { useEffect, useState } from 'react';

export default function AnimatedTitle({ text }: { text: string }) {
  const [displayedText, setDisplayedText] = useState('');
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    let currentIndex = 0;
    const typingSpeed = 100; // 打字速度（毫秒）

    const typeText = () => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
        setTimeout(typeText, typingSpeed);
      } else {
        setIsAnimating(false);
      }
    };

    typeText();
  }, [text]);

  return (
    <h2 className="animated-title">
      <span className="animated-text">{displayedText}</span>
      {isAnimating && <span className="cursor">|</span>}
    </h2>
  );
}

