export default function Hero() {
  return (
    <section className="hero" id="hero" aria-label="Introduction">
      <div className="wrap">
        <h1 className="hero-headline">
          <span className="line" style={{ '--i': 0 }}><span>Expertise</span></span>
          <span className="line" style={{ '--i': 1 }}><span>driven by</span></span>
          <span className="line" style={{ '--i': 2 }}><span>real people.</span></span>
        </h1>
        <div className="hero-foot">
          <p className="hero-sub">
            Two independent specialists in{' '}
            <a href="#service-finance">finance</a> and{' '}
            <a href="#service-technology">technology</a>. We embrace every tool
            available, including AI, while keeping human judgment, experience,
            and care at the center of everything we do.
          </p>
          <a href="#contact" className="text-link">Get in touch</a>
        </div>
      </div>
    </section>
  )
}
