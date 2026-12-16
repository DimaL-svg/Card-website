

export const Hero = () => {
  return (
    <section className="hero-section" id="home" data-aos="fade-left">
      <div className="container hero-container">
        
        <div className="hero-content">
          <div className="status-badge">
            <span className="status-dot"></span>
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <p className="hero-subtitle">Hello, I'm Dmytro Lytvynenko</p>

          <h1 className="hero-title">
            Trainee Full-<span className="title-gradient">Stack</span>
            <br />
            Developer.
          </h1>

          <p className="hero-description">
            I craft clean, responsive digital experiences where thoughtful design meets reliable, maintainable code.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn-primary btn-large">
              View projects <span className="btn-arrow">↗</span>
            </a>
            <a href="#contact" className="btn-secondary btn-large">
              Contact me
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbital-ring ring-outer">
            <span className="orbit-dot dot-top"></span>
          </div>
          <div className="orbital-ring ring-inner">
            <span className="orbit-dot dot-bottom"></span>
          </div>
          <div className="floating-badge badge-code">
            <span>&lt;/&gt;</span>
          </div>
          <div className="floating-badge badge-pills">
            build • learn • improve
          </div>
          <div className="code-card">
            <div className="code-card-header">
              <div className="window-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <span className="file-name">developer.ts</span>
            </div>

            <div className="code-card-body">
              <pre>
                <code>
                  <span className="line"><span className="ln">01</span>  <span className="k">const</span> <span className="v">developer</span> = &#123;</span>
                  <span className="line"><span className="ln">02</span>    <span className="p">name</span>: <span className="s">'Dmytro Lytvynenko'</span>,</span>
                  <span className="line"><span className="ln">03</span>    <span className="p">role</span>: <span className="s">'Full-Stack'</span>,</span>
                  <span className="line"><span className="ln">04</span>    <span className="p">curious</span>: <span className="b">true</span>,</span>
                  <span className="line"><span className="ln">05</span>    <span className="p">coffee</span>: <span className="n">Infinity</span></span>
                  <span className="line"><span className="ln">06</span>  &#125;</span>
                </code>
              </pre>
            </div>
          </div>

        </div>
      </div>
      <div className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
      </div>
    </section>
  );
};

export default Hero;