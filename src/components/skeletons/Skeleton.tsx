import React from 'react';
export const ProjectsSkeleton: React.FC = () => {
  const skeletonItems = [0, 1];

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-label">03 / SELECTED WORK</div>
        <h2 className="section-title">Things I’ve built.</h2>
        <p className="section-subtitle-text">
          A selection of projects where I explored product thinking, interface craft, and clean engineering.
        </p>
        
        <div className="projects-list">
          {skeletonItems.map((idx) => (
            <div key={idx} className={`project-big-card ${idx % 2 !== 0 ? 'reversed' : ''}`}>
              <div className="project-preview skeleton-pulse" style={{ width: '600px', height: '400px', backgroundColor: '#e2e8f0', borderRadius: '8px' }}>
                <div style={{ width: '100%', height: '100%' }} />
              </div>
              <div className="project-details">
                <span className="project-num skeleton-pulse" style={{ display: 'inline-block', width: '30px', height: '20px', backgroundColor: '#e2e8f0', borderRadius: '4px' }} />
                <h3 className="project-heading skeleton-pulse" style={{ width: '70%', height: '28px', backgroundColor: '#e2e8f0', borderRadius: '4px', margin: '12px 0' }} />
                <p className="project-desc skeleton-pulse" style={{ width: '100%', height: '16px', backgroundColor: '#e2e8f0', borderRadius: '4px', marginBottom: '8px' }} />
                <p className="project-desc skeleton-pulse" style={{ width: '85%', height: '16px', backgroundColor: '#e2e8f0', borderRadius: '4px' }} />
                <div className="project-tech-tags" style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                  <span className="tech-tag skeleton-pulse" style={{ width: '60px', height: '24px', backgroundColor: '#e2e8f0', borderRadius: '4px' }} />
                  <span className="tech-tag skeleton-pulse" style={{ width: '80px', height: '24px', backgroundColor: '#e2e8f0', borderRadius: '4px' }} />
                  <span className="tech-tag skeleton-pulse" style={{ width: '50px', height: '24px', backgroundColor: '#e2e8f0', borderRadius: '4px' }} />
                </div>
                <div className="project-links" style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
                  <div className="skeleton-pulse" style={{ width: '90px', height: '24px', backgroundColor: '#e2e8f0', borderRadius: '4px' }} />
                  <div className="skeleton-pulse" style={{ width: '110px', height: '24px', backgroundColor: '#e2e8f0', borderRadius: '4px' }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSkeleton;
