import { useEffect, useState } from 'react'

import { faCode, faCodeBranch, faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Loader from 'react-loaders'

import AnimatedLetters from '../AnimatedLetters'
import './index.scss'

// Projects data - easily scalable for future additions
const projects = [
  {
    id: 1,
    title: 'IPPOSHIELD - Multi-Microservice SaaS Monitoring Platform',
    description: 'Architected and developed a 5-microservice SaaS ecosystem (Admin, Client, Third-party, Security, Services-Core) designed for high-volume REST API processing and secure orchestration.',
    technologies: ['AWS API Gateway', 'RabbitMQ', 'MongoDB', 'REST APIs', 'Spring Boot', 'Swagger/OpenAPI'],
    category: 'Microservices & SaaS',
    status: 'Completed',
    year: '2024',
    company: 'Ippopay',
    features: [
      'Established API Gateway as a central orchestration layer with request throttling, caching, and unified APIs',
      'Engineered custom rule engine evaluating metrics with boolean operators (AND, OR, NOT) and real-time alerts',
      'Deployed 4-database architecture (Admin, Client, Services, and Shared MongoDB) for isolation and scaling',
      'Authored Swagger/OpenAPI documentation enabling automatic client-side code generation'
    ],
    images: [],
    githubUrl: null,
    liveUrl: null,
    isPrivate: true
  },
  {
    id: 2,
    title: 'ARM - Automated Reconciliation Module',
    description: 'Devised and deployed a highly secure enterprise finance matching tool supporting automated multi-way transaction matching across banks, networks, and payment processors.',
    technologies: ['Spring Boot', 'Oracle Database', 'Rule Engine', 'SFTP', 'HTTPS', 'XML/CSV/XLS Processing'],
    category: 'Enterprise Finance',
    status: 'Completed',
    year: '2024',
    company: 'Ippopay',
    features: [
      'Devised a sophisticated 4-way matching workflow across banks, payment processors, and networks',
      'Constructed a configuration-driven data mapping module supporting CSV, XLS, and XML data fields',
      'Facilitated automated import flows across secure SFTP, email, and HTTPS channels',
      'Formulated exception management workflows with manual override capabilities and complete audit trails'
    ],
    images: [],
    githubUrl: null,
    liveUrl: null,
    isPrivate: true
  },
  {
    id: 3,
    title: 'TMB Statement Generation System',
    description: 'Designed a high-throughput, distributed batch processing engine focused on parallel, asynchronous document generation and real-time stream data processing.',
    technologies: ['RabbitMQ', 'Redis', 'Apache Spark', 'Akka Streams', 'Spring Scheduler', 'Thymeleaf', 'PDFBox'],
    category: 'Batch Processing',
    status: 'Completed',
    year: '2024',
    company: 'Ippopay',
    features: [
      'Architected a distributed batch processing engine handling high-volume queries with Spring Scheduler',
      'Provisioned a RabbitMQ infrastructure with 9 queues and 3 exchanges for parallel generation patterns',
      'Pioneered a robust distributed retry engine featuring exponential backoff and Dead Letter Queues (DLQ)',
      'Streamlined an encrypted PDF (AES-256) document pipeline using Thymeleaf templates and PDFBox API'
    ],
    images: [],
    githubUrl: null,
    liveUrl: null,
    isPrivate: true
  }
]

const Projects = () => {
  const projectsArray = 'Projects'.split('')
  const [letterClass, setLetterClass] = useState('text-animate')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  // Get unique categories for filtering
  const categories = ['All', ...new Set(projects.map(project => project.category))]

  // Filter projects based on selected category
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.category === filter)

  return (
    <>
      <div className="container projects-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={projectsArray}
              idx={15}
            />
          </h1>
          <p>
            A showcase of production-level technical implementations spanning microservices design,
            high-performance batch processing pipelines, and enterprise financial reconciliation systems.
          </p>
          
          {/* Category Filter */}
          <div className="filter-container">
            {categories.map(category => (
              <button
                key={category}
                className={`filter-btn ${filter === category ? 'active' : ''}`}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-container">
          <div className="projects-grid">
            {filteredProjects.map((project, index) => (
              <div key={project.id} className="project-card" style={{animationDelay: `${index * 0.1}s`}}>
                {/* Project Images Section - with provision for multiple images */}
                {project.images && project.images.length > 0 && (
                  <div className="project-images">
                    <div className="image-carousel">
                      {project.images.map((image, idx) => (
                        <img key={idx} src={image} alt={`${project.title} ${idx + 1}`} />
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="project-content">
                  <div className="project-header">
                    <div className="project-meta">
                      <span className="category">{project.category}</span>
                      <span className="year">{project.year}</span>
                      <span className={`status ${project.status.toLowerCase()}`}>
                        {project.status}
                      </span>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="company">{project.company}</p>
                  </div>

                  <p className="project-description">{project.description}</p>

                  <div className="project-features">
                    <h4>Key Features:</h4>
                    <ul>
                      {project.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="technologies">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noreferrer" className="project-link">
                        <FontAwesomeIcon icon={faCodeBranch} />
                        <span>Code</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="project-link">
                        <FontAwesomeIcon icon={faExternalLinkAlt} />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.isPrivate && (
                      <span className="private-indicator">
                        <FontAwesomeIcon icon={faCode} />
                        <span>Enterprise Project</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Loader type="pacman" />
    </>
  )
}

export default Projects