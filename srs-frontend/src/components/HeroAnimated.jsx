import React, { useEffect, useRef } from 'react';
import './HeroAnimated.css';

export default function HeroAnimated({ src, mediaSrc, alt = 'Hero image', className = '', style = {} }) {
  const imgRef = useRef(null);
  const isVideo = typeof mediaSrc === 'string' && /\.(mp4|webm|mov)(\?|$)/i.test(mediaSrc);

  useEffect(() => {
    // Respect reduced motion preferences
    const mq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq && mq.matches && imgRef.current) {
      imgRef.current.style.animation = 'none';
    }
  }, []);

  return (
    <div className={`hero-animated-root ${className}`} style={style}>
      {isVideo ? (
        <video
          ref={imgRef}
          src={mediaSrc}
          className="hero-animated-image"
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        <img ref={imgRef} src={src} alt={alt} className="hero-animated-image" />
      )}
    </div>
  );
}
