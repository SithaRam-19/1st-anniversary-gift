import { useState, useEffect } from 'react';

const useTypingEffect = (text, speed = 60, startDelay = 0) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isDone, setIsDone] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    setDisplayedText('');
    setIsDone(false);
    setStarted(false);

    const startTimer = setTimeout(() => {
      setStarted(true);
    }, startDelay);

    return () => clearTimeout(startTimer);
  }, [text, startDelay]);

  useEffect(() => {
    if (!started) return;
    if (displayedText.length >= text.length) {
      setIsDone(true);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayedText(text.slice(0, displayedText.length + 1));
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedText, text, speed, started]);

  return { displayedText, isDone };
};

export default useTypingEffect;
