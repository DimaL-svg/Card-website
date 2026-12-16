
import React from 'react';

export const About: React.FC = () => {
  return (
    <section className="section" id="about" data-aos="fade-right">
      <div className="container">
        <div className="section-label">01 / ABOUT</div>
        <h2 className="section-title">Building with purpose.</h2>

        <div className="about-content">
          <div className="about-text-block">
            <h3 className="about-highlight-heading">
              I&rsquo;m a trainee full-stack developer passionate about
              creating meaningful web experiences — combining
              <span className="text-purple"> thoughtful design,
              clean code, and practical solutions.</span>
            </h3>

            <p className="about-description">
              My journey into software development began with curiosity
              about how technology works and how digital products are
              built. Over time, that curiosity grew into a genuine passion
              for turning ideas into functional, well-structured
              applications that solve real-world problems.
            </p>

            <p className="about-description">
              I work with modern frontend technologies such as React,
              TypeScript, JavaScript, and Tailwind CSS, while also
              developing my backend skills with PHP and Laravel.
              I enjoy understanding the entire development process —
              from designing user interfaces and managing application
              state to building APIs, working with databases, and
              implementing server-side logic.
            </p>

            <p className="about-description">
              Through personal projects, I focus on applying what I learn
              in practice, exploring different approaches, and improving
              my ability to write maintainable and reliable code.
              I believe that becoming a good developer is not just about
              knowing technologies, but understanding why and when
              to use them.
            </p>

            <p className="about-description">
              Currently, I&rsquo;m focused on strengthening my React skills, exploring the Next.js ecosystem, and
              building full-stack applications. My goal is to grow as
              a developer, contribute to meaningful projects, and
              continuously improve through real-world experience.
            </p>
          </div>

          <div className="about-features-card">
            <div className="badge-code-small">&lt;/&gt;</div>

            <div className="feature-item">
              <span className="feature-num">01</span>
              <div>
                <h4 className="feature-title">Full-stack mindset</h4>
                <p className="feature-desc">
                  Understanding both the user experience and the
                  technology behind it.
                </p>
              </div>
            </div>

            <div className="feature-item">
              <span className="feature-num">02</span>
              <div>
                <h4 className="feature-title">Learning by building</h4>
                <p className="feature-desc">
                  Turning knowledge into practical projects and
                  improving with every implementation.
                </p>
              </div>
            </div>

            <div className="feature-item">
              <span className="feature-num">03</span>
              <div>
                <h4 className="feature-title">Clean & thoughtful code</h4>
                <p className="feature-desc">
                  Writing understandable, maintainable code with
                  attention to detail.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
