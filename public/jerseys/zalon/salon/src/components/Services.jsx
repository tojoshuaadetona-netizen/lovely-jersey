const services = [
  { id: 1, title: 'Hair', description: 'Braids, sew-ins, wig revamps, styling, treatments and protective styles tailored to you.', icon: '💇‍♀️' },
  { id: 2, title: 'Makeup', description: 'Flawless everyday glam, soft glam and full glam looks for any occasion.', icon: '💄' },
  { id: 3, title: 'Bridal Makeup', description: 'Complete bridal beauty packages so you look radiant on your special day.', icon: '👰' },
  { id: 4, title: 'Nails', description: 'Manicures, pedicures, acrylics, gel polish and creative nail art.', icon: '💅' },
  { id: 5, title: 'Lashes', description: 'Classic, hybrid and volume lash extensions for beautiful, lasting results.', icon: '👁️' },
  { id: 6, title: 'Manicure and Pedicure', description: 'Semi-permanent ombre brows that frame your face perfectly.', icon: '✨' },
  { id: 7, title: 'Facials', description: 'Refreshing facial treatments that cleanse, nourish and rejuvenate your skin.', icon: '🧖‍♀️' },
  { id: 8, title: 'Body Message/ ASMR massage', description: 'Safe, professional piercing services in a clean environment.', icon: '💎' },
  { id: 9, title: 'Body Message', description: 'Stylish tooth gems that add a unique sparkle to your smile.', icon: '😁' },
  { id: 10, title: 'Wig Making & Revamp', description: 'Custom wig making and professional revamp to restore and restyle your units.', icon: '👑' },
  { id: 11, title: 'Training', description: 'Beauty training programmes for aspiring stylists who want to level up.', icon: '📚' },
]

const whyUs = [
  { title: 'Experienced Specialists', text: 'Our team is skilled, professional and passionate about making you look your best.' },
  { title: 'Personalised Service', text: 'Every look is tailored to your style, face shape, occasion and preferences.' },
  { title: 'Quality Products', text: 'We use only high-quality beauty products and materials for lasting results.' },
  { title: 'Hygienic Salon', text: 'Clean, comfortable and welcoming environment you can relax in.' },
  { title: 'All-in-One Beauty', text: 'Hair, makeup, nails, lashes and more under one roof.' },
  { title: 'Easy Booking', text: 'Convenient booking and home-service options available.' },
]

const Services = () => {
  return (
    <>
      <section id="services" className="section services">
        <div className="container">
          <h2 className="section-title">Our Beauty Services</h2>
          <p className="section-subtitle">
            From the first wash to the final finishing touch — everything you need for a full glam session.
          </p>
          <div className="services__grid">
            {services.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-card__icon">{service.icon}</div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why-us" className="section why-us">
        <div className="container">
          <h2 className="section-title">Why Choose MissyJay?</h2>
          <p className="section-subtitle">
            We create personalised beauty experiences that leave every client looking beautiful and feeling confident.
          </p>
          <div className="why-us__grid">
            {whyUs.map((item, index) => (
              <div key={index} className="why-card">
                <div className="why-card__number">{String(index + 1).padStart(2, '0')}</div>
                <h3 className="why-card__title">{item.title}</h3>
                <p className="why-card__text">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section gallery-placeholder">
        <div className="container">
          <h2 className="section-title">Our Work</h2>
          <p className="section-subtitle">
            Space reserved for your transformation photos. Replace the placeholders with your own images.
          </p>
          <div className="gallery__grid">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div key={num} className="gallery__item">
                {/* <span>Photo {num}<br />(Add your image)</span> */}
                <img src={ `/images/photo${num}.jpg`} alt={`Transformation ${num}`} loading="lazy"/>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Services