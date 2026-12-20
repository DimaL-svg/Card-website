import React from 'react';
import githubIcon from '@/app/assets/icons/github.svg';
import Image from 'next/image';
import {connection} from 'next/server'
import { prisma } from '@/lib/prisma';
export const Projects: React.FC = async () => {
  await connection(); 
  const projects = await prisma.project.findMany({
    where:{
      isVisible:true
    },
    orderBy:{
      id:'asc'
    }
  });
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-label">03 / SELECTED WORK</div>
        <h2 className="section-title">Things I’ve built.</h2>
        <p className="section-subtitle-text">
          A selection of projects where I explored product thinking, interface craft, and clean engineering.
        </p>
        <div className="projects-list">
          {projects.map((proj, idx) => (
            <div key={idx} className={`project-big-card ${idx % 2 !== 0 ? 'reversed' : ''}`}>
              <div className="project-preview">
                <Image src={proj.previewImage ?? 'https://via.placeholder.com/600x400'} alt={proj.title} width={600} height={400} />
              </div>
              <div className="project-details">
                <span className="project-num">{proj.id}</span>
                <h3 className="project-heading">{proj.title}</h3>
                <p className="project-desc">{proj.description}</p>
                <div className="project-tech-tags">
                  {proj.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="tech-tag">{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={proj.githubUrl || '#'} className="proj-link">
                    <Image src={githubIcon} alt="GitHub" width="24" height="24" />
                    GitHub
                  </a>
                  <a href={proj.demoUrl || '#'} className="proj-link live">
                    <span className="icon-live">↗</span> Live demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;