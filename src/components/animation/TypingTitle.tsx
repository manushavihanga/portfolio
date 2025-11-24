"use client";

import { useEffect, useState } from "react";

interface TypingTitleProps {
  titles: string[];
  speed?: number;
  pause?: number;
}

export default function TypingTitle({
  titles,
  speed = 100,
  pause = 1200,
}: TypingTitleProps) {
  const [index, setIndex] = useState<number>(0);
  const [subIndex, setSubIndex] = useState<number>(0);
  const [reverse, setReverse] = useState<boolean>(false);

  useEffect(() => {
    if (titles.length === 0) return;

    // Word completed → pause then delete
    if (!reverse && subIndex === titles[index].length) {
      const timeout = setTimeout(() => setReverse(true), pause);
      return () => clearTimeout(timeout);
    }

    // Word deleted completely → move to next
    if (reverse && subIndex === 0) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % titles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, speed);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, titles, speed, pause]);

  return (
    <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text text-transparent">
      {titles[index].substring(0, subIndex)}
    </span>
  );
}
