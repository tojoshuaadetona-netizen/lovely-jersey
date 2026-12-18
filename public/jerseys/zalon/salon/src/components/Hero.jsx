import { useState, useEffect } from 'react'
 const Hero = () => {
  const slides = [
    {
      id: 1,
      image: '/images/Hero.jpg',
      title: 'Luxury Beauty Experience',
      subtitle: 'Hair • Makeup • Nails • Lashes',
    },
    {
      id: 2,
      image: "/images/logo.jpg",
      title: 'Transform Your Look',
      subtitle: 'Expert Stylists • Premium Results',
    },
    {
      id: 3,
      image: `/images/wig.jpg`,
      title: 'Your Glow Starts Here',
      subtitle: 'Book Your Appointment Today',
    },
  ]

  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const goToSlide = (index) => setCurrent(index)
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length)
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)

  return (
    <section id="home" className="hero">
      <div className="hero__slider">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero__slide ${index === current ? 'hero__slide--active' : ''}`}
          >
            <div className="hero__image">
              <img src={slide.image} alt={slide.title || "Hero image"}  />
            </div>
            <div className="hero__overlay"></div>
          </div>
        ))}
      </div>

      <div className="hero__content">
        <div className="container">
          <p className="hero__badge">Welcome to MissyJay Beauty Salon</p>
          <h1 className="hero__title">{slides[current].title}</h1>
          <p className="hero__subtitle">{slides[current].subtitle}</p>
          <p className="hero__desc">
            From braids, sew-ins & wig revamps to makeup, nails, lashes and bridal beauty —
            our team creates personalised looks in a clean, welcoming salon.
          </p>
          <div className="hero__actions">
            <a
              href="https://wa.me/23490166592016"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Book Appointment
            </a>
            <a href="#services" className="btn btn-outline">
              View Services
            </a>
          </div>
        </div>
      </div>

      <button className="hero__arrow hero__arrow--prev" onClick={prevSlide} aria-label="Previous">
        ‹
      </button>
      <button className="hero__arrow hero__arrow--next" onClick={nextSlide} aria-label="Next">
        ›
      </button>

      <div className="hero__dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`hero__dot ${index === current ? 'hero__dot--active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero