'use client'

import { motion } from 'framer-motion'
import { Github, ExternalLink, Code } from 'lucide-react'
import PageTransition from '@/components/PageTransition'
import { useState } from 'react'

const Projects = () => {
  const [filter, setFilter] = useState('All')

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with real-time inventory management, payment integration, and admin dashboard.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redis'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      featured: true
    },
    {
      title: 'AI Chat Assistant',
      description: 'Intelligent chatbot powered by GPT-4 with context awareness, multi-turn conversations, and custom knowledge base.',
      tech: ['Next.js', 'OpenAI', 'Python', 'FastAPI', 'PostgreSQL'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      featured: true
    },
    {
      title: 'Real-Time Analytics Dashboard',
      description: 'Interactive dashboard for monitoring application metrics with live data visualization and alerting system.',
      tech: ['React', 'D3.js', 'WebSocket', 'Express', 'InfluxDB'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      featured: true
    },
    {
      title: 'Social Media Aggregator',
      description: 'Platform that aggregates posts from multiple social media platforms with sentiment analysis and trending topics.',
      tech: ['Vue.js', 'Python', 'Django', 'Celery', 'MongoDB'],
      github: 'https://github.com',
      demo: null,
      featured: false
    },
    {
      title: 'Cloud Storage Service',
      description: 'Distributed file storage system with encryption, version control, and collaborative features.',
      tech: ['React', 'Go', 'AWS S3', 'Docker', 'Kubernetes'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      featured: false
    },
    {
      title: 'Task Management App',
      description: 'Collaborative project management tool with kanban boards, time tracking, and team analytics.',
      tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'TailwindCSS'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      featured: false
    },
    {
      title: 'Image Recognition API',
      description: 'REST API for image classification and object detection using deep learning models.',
      tech: ['Python', 'TensorFlow', 'FastAPI', 'Docker', 'Redis'],
      github: 'https://github.com',
      demo: null,
      featured: false
    },
    {
      title: 'Cryptocurrency Tracker',
      description: 'Real-time cryptocurrency price tracking with portfolio management and price alerts.',
      tech: ['React Native', 'Node.js', 'MongoDB', 'WebSocket'],
      github: 'https://github.com',
      demo: 'https://demo.com',
      featured: false
    }
  ]

  const techStack = ['All', 'React', 'Next.js', 'Python', 'Node.js', 'MongoDB', 'AI/ML']

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.tech.some(tech => tech.toLowerCase().includes(filter.toLowerCase())))

  return (
    <PageTransition>
      <div className="min-h-screen py-20 animated-gradient">
        <div className="absolute inset-0 grid-bg opacity-30" />
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A showcase of my work - from concept to deployment
            </p>
          </motion.div>

          {/* Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {techStack.map((tech) => (
              <button
                key={tech}
                onClick={() => setFilter(tech)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  filter === tech
                    ? 'bg-primary text-primary-foreground glow'
                    : 'glass hover:bg-muted'
                }`}
              >
                {tech}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-xl p-6 glow-hover group"
              >
                {project.featured && (
                  <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold bg-primary/20 text-primary rounded-full border border-primary/30">
                    Featured
                  </div>
                )}
                
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <Code className="w-5 h-5 text-primary" />
                </div>

                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 text-xs font-medium bg-muted/50 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto glass rounded-2xl p-8 text-center"
          >
            <h3 className="text-2xl font-bold mb-4">Want to see more?</h3>
            <p className="text-muted-foreground mb-6">
              Check out my GitHub profile for more projects and open-source contributions.
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold magnetic-btn glow-hover"
            >
              <Github className="w-5 h-5" />
              Visit GitHub
            </a>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}

export default Projects