import { ExternalLink, Star } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import styles from './Portfolio.module.css';
import Button from '../components/Button';
import { projects } from '../data/projects';

const ProjectCard = ({ project }) => (
  <div className={styles.projectCard}>
    <div className={styles.browserBar}>
      <div className={styles.browserDots}>
        <div className={`${styles.dot} ${styles.red}`}></div>
        <div className={`${styles.dot} ${styles.yellow}`}></div>
        <div className={`${styles.dot} ${styles.green}`}></div>
      </div>
      <div className={styles.browserUrl}>{new URL(project.live || project.github).hostname}</div>
    </div>
    <div className={styles.imageWrapper}>
      <img src={project.image} alt={project.name} className={styles.projectImage} loading="lazy" />
    </div>
    <div className={styles.content}>
      <h3 className={styles.projectTitle}>{project.name}</h3>
      <p className={styles.projectDesc}>{project.description}</p>
      
      <div className={styles.tags}>
        {project.technologies.map((tech, i) => (
          <span key={i} className={styles.tag}>{tech}</span>
        ))}
      </div>
      
      <div className={styles.links}>
        {project.live && (
          <Button variant="primary" href={project.live} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
            <ExternalLink size={16} /> LIVE WEBSITE
          </Button>
        )}
        <Button variant="outline" href={project.github} style={{ padding: '0.5rem' }} aria-label="View Code">
          <FaGithub size={20} />
        </Button>
      </div>
    </div>
  </div>
);

const Portfolio = () => {
  const featuredProject = projects.find(p => p.featured && p.id === 'darshil-portfolio') || projects[0];
  const regularProjects = projects.filter(p => p.id !== featuredProject.id);

  return (
    <div className="animate-fade-in">
      <header className={`pageHeader ${styles.header}`}>
        <div className="container">
          <h1 className={styles.title}>Our <span className="text-gradient-accent">Work.</span></h1>
          <p className={styles.subtitle}>
            Explore our latest projects, interactive experiences, and open-source contributions.
          </p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          
          {/* Featured Project */}
          <div className={styles.featuredSection}>
            <h2 className={styles.featuredSectionTitle}><Star size={20} fill="currentColor" /> FEATURED PROJECT</h2>
            
            <div className={styles.featuredCard}>
              <div className={styles.featuredContent}>
                <h3>{featuredProject.name}</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem', lineHeight: '1.7' }}>
                  {featuredProject.description}
                </p>
                
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
                  {featuredProject.technologies.map((tech, i) => (
                    <span key={i} style={{ 
                      background: 'rgba(255, 255, 255, 0.05)', 
                      padding: '0.4rem 1rem', 
                      borderRadius: '20px', 
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: 'var(--accent-secondary)'
                    }}>{tech}</span>
                  ))}
                </div>
                
                <div style={{ display: 'flex', gap: '1rem' }}>
                  {featuredProject.live && (
                    <Button variant="primary" href={featuredProject.live}>
                      <ExternalLink size={18} /> LIVE WEBSITE
                    </Button>
                  )}
                  <Button variant="outline" href={featuredProject.github}>
                    <FaGithub size={18} /> GITHUB
                  </Button>
                </div>
              </div>
              
              <div className={styles.featuredImageWrapper}>
                <div className={styles.browserBar} style={{ background: 'rgba(0, 0, 0, 0.5)' }}>
                  <div className={styles.browserDots}>
                    <div className={`${styles.dot} ${styles.red}`}></div>
                    <div className={`${styles.dot} ${styles.yellow}`}></div>
                    <div className={`${styles.dot} ${styles.green}`}></div>
                  </div>
                </div>
                <img src={featuredProject.image} alt={featuredProject.name} className={styles.featuredImage} />
              </div>
            </div>
          </div>
          
          {/* All Projects Grid */}
          <div className={styles.grid}>
            {regularProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          
          {/* GitHub Section */}
          <div className={styles.githubSection}>
            <FaGithub size={48} style={{ margin: '0 auto 1.5rem', color: 'var(--text-main)' }} />
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Open Source Contributions</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto' }}>
              We believe in giving back to the community. Check out our public repositories, experiments, and open-source tools.
            </p>
            <Button variant="glass" href="https://github.com/Darshilking208">
              VIEW GITHUB PROFILE
            </Button>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Portfolio;
