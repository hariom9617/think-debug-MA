import { useState, useEffect, useCallback } from 'react'

const SLIDES = [
  {
    id: 1,
    img: '/banner-1.jpg',
    accent: '#f5a623',
  },
  {
    id: 2,
    img: '/banner-2.jpg',
    accent: '#2d6fb5',
  },
]

export default function Slider() {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % SLIDES.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent(c => (c - 1 + SLIDES.length) % SLIDES.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 3500)
    return () => clearInterval(timer)
  }, [next])

  const slide = SLIDES[current]

  return (
    <div className="slider">
      <div className="slide-track" style={{ backgroundImage: `url(${slide.img})`, backgroundPosition: 'center', backgroundColor: slide.accent }}>
        <div className="slide-content">
          <div className="slide-left">
          </div>

          <div className="slide-right" />
        </div>

        <button className="slider-arrow slider-prev" onClick={prev} aria-label="Previous slide">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="#333" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <button className="slider-arrow slider-next" onClick={next} aria-label="Next slide">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M9 18l6-6-6-6" stroke="#333" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className="slider-dots">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              className={`dot${i === current ? ' dot-active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
