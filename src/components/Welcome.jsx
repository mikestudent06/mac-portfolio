import React, { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

const FONT_WEIGHTS = {
  subtitle: {min: 100, max: 400, default: 100},
  title: {min: 100, max: 900, default: 100},
}

const renderText = (text, className, baseWeight = 400) => {
  return [...text].map((char, index) => (
    <span key={index} className={className} style={{ fontVariationSettings: `'wght' ${baseWeight}` }}>
      {char === ' ' ? '\u00A0' : char}
    </span>
  ))
}

const setupTextHover = (container, type) => {
  if (!container) return;

  const letters = container.querySelectorAll('span');
  const {min, max, default: base} = FONT_WEIGHTS[type];

  const animateLetter = (letter, weight, duration= 0.25) => {
    return gsap.to(letter, {
      duration: duration,
      ease: "power2.out",
      fontVariationSettings: `'wght' ${weight}`,
    })
  }

  const handleMouseMove = (e) => {
    const { left } = container.getBoundingClientRect();
    const mouseX = e.clientX - left;

    letters.forEach((letter) => {
      const { left: l, width: w } = letter.getBoundingClientRect();
      const distance = Math.abs(mouseX - (l - left + w / 2));
      const intensity = Math.exp(-(distance ** 2) / 2000);

      animateLetter(letter, min + (max - min) * intensity);
    });
  };

  const handleMouseLeave = () => {
    letters.forEach((letter) => {
      animateLetter(letter, base);
    });
  };

  container.addEventListener('mousemove', handleMouseMove);
  container.addEventListener('mouseleave', handleMouseLeave);
}

const Welcome = () => {
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);

  useGSAP(() => {
    const subtitleAnim = setupTextHover(subtitleRef.current, 'subtitle');
    const titleAnim = setupTextHover(titleRef.current, 'title');

    return () => {
      subtitleAnim?.kill();
      titleAnim?.kill();
    };
  });

  return (
    <section id="welcome">
      <p ref={subtitleRef}>{renderText("Bonjour, je suis Michel MOUHANI ! Bienvenue sur mon ", "text-3xl font-georama", 100 )}</p>
      <h1 ref={titleRef} className='mt-7'>{renderText("site web.", "text-9xl italic font-georama", 100 )}</h1>

    </section>
  )
}

export default Welcome