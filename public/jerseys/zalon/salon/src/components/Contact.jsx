const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact__grid">
          <div className="contact__info">
            <h2 className="contact__title">Ready for Your Beauty Moment?</h2>
            <p className="contact__text">
              Whether you’re visiting our salon or getting ready from home, we’re here to make your
              beauty experience effortless. Book your next appointment with MissyJay and leave
              looking beautiful, feeling confident and ready to take on the day.
            </p>

            <div className="contact__details">
              <div className="contact__item">
                <div className="contact__icon">📍</div>
                <div>
                  <h4>Address</h4>
                  <p>Aso rock bus stop, opposite Elite Hotel<br />Igbo Eleri, Ojo, Lagos</p>
                </div>
              </div>

              <div className="contact__item">
                <div className="contact__icon">📞</div>
                <div>
                  <h4>Phone</h4>
                  <p>
                    <a href="tel:+23490166592016">090166592016</a>
                  </p>
                </div>
              </div>

              <div className="contact__item">
                <div className="contact__icon">🕐</div>
                <div>
                  <h4>Opening Hours</h4>
                  <p>
                    Mon – Sat: 09:00 AM – 07:00 PM<br />
                    Sunday: 1:00 PM – 07:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="contact__actions">
              <a
                href="https://wa.me/23490166592016"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                WhatsApp Us
              </a>
              <a href="tel:+23490166592016" className="btn btn-dark">
                Call Now
              </a>
            </div>
          </div>

          <div className="contact__visual">
            <div className="contact__logo-area">
              <div className="contact__logo-box ">
                <img src="/images/logo.jpg" alt="logo" />
              </div>
              <h3 className="contact__brand">MissyJay</h3>
              <p className="contact__tagline">Beauty Salon • Lagos</p>
            </div>

            <div className="contact__photo img-placeholder">
              <span>Salon Photo<br />(Add image here)</span>
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__brand">
            <div className="logo-placeholder">MJ</div>
            <span>MissyJay Beauty Salon</span>
          </div>
          <p className="footer__copy">
            © {new Date().getFullYear()} MissyJay. All rights reserved.
          </p>
          <div className="footer__links">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </section>
  )
}

export default Contact