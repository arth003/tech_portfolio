'use client'

import { motion } from 'framer-motion'
import { Award, ExternalLink, CheckCircle2 } from 'lucide-react'
import PageTransition from '@/components/PageTransition'

const Certifications = () => {
  const certifications = [
    {
      name: 'AWS Certified Solutions Architect - Professional',
      organization: 'Amazon Web Services',
      year: '2024',
      verificationUrl: 'https://aws.amazon.com/verification',
      category: 'Cloud Computing',
      skills: ['AWS', 'Cloud Architecture', 'DevOps']
    },
    {
      name: 'Google Professional Cloud Architect',
      organization: 'Google Cloud',
      year: '2024',
      verificationUrl: 'https://google.com/verification',
      category: 'Cloud Computing',
      skills: ['GCP', 'Kubernetes', 'Cloud Services']
    },
    {
      name: 'Meta Front-End Developer Professional Certificate',
      organization: 'Meta (Facebook)',
      year: '2023',
      verificationUrl: 'https://coursera.org/verification',
      category: 'Web Development',
      skills: ['React', 'JavaScript', 'HTML/CSS']
    },
    {
      name: 'Deep Learning Specialization',
      organization: 'DeepLearning.AI',
      year: '2023',
      verificationUrl: 'https://coursera.org/verification',
      category: 'AI/ML',
      skills: ['Neural Networks', 'TensorFlow', 'PyTorch']
    },
    {
      name: 'Certified Kubernetes Administrator (CKA)',
      organization: 'Cloud Native Computing Foundation',
      year: '2023',
      verificationUrl: 'https://cncf.io/verification',
      category: 'DevOps',
      skills: ['Kubernetes', 'Docker', 'Container Orchestration']
    },
    {
      name: 'MongoDB Certified Developer',
      organization: 'MongoDB University',
      year: '2023',
      verificationUrl: 'https://university.mongodb.com/verification',
      category: 'Database',
      skills: ['MongoDB', 'NoSQL', 'Database Design']
    },
    {
      name: 'Machine Learning Engineering for Production',
      organization: 'DeepLearning.AI',
      year: '2022',
      verificationUrl: 'https://coursera.org/verification',
      category: 'AI/ML',
      skills: ['MLOps', 'Model Deployment', 'ML Systems']
    },
    {
      name: 'Full Stack Web Development with React',
      organization: 'The Hong Kong University of Science and Technology',
      year: '2022',
      verificationUrl: 'https://coursera.org/verification',
      category: 'Web Development',
      skills: ['React', 'Node.js', 'Express']
    },
    {
      name: 'Python for Data Science and AI',
      organization: 'IBM',
      year: '2022',
      verificationUrl: 'https://coursera.org/verification',
      category: 'Data Science',
      skills: ['Python', 'Pandas', 'NumPy']
    }
  ]

  const categories = ['All', 'Cloud Computing', 'Web Development', 'AI/ML', 'DevOps', 'Database', 'Data Science']
  const [filter, setFilter] = useState('All')

  const filteredCertifications = filter === 'All' 
    ? certifications 
    : certifications.filter(cert => cert.category === filter)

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
              Certifications & <span className="gradient-text">Awards</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional certifications and achievements demonstrating expertise
            </p>
          </motion.div>

          {/* Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  filter === category
                    ? 'bg-primary text-primary-foreground glow'
                    : 'glass hover:bg-muted'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Certifications Grid */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredCertifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-xl p-6 glow-hover group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="px-3 py-1 text-xs font-semibold bg-secondary/20 text-secondary rounded-full">
                    {cert.year}
                  </span>
                </div>

                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                  {cert.name}
                </h3>

                <p className="text-sm text-primary font-semibold mb-3">
                  {cert.organization}
                </p>

                <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>{cert.category}</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {cert.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-2 py-1 text-xs bg-muted/50 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-primary hover:underline"
                >
                  <ExternalLink className="w-4 h-4" />
                  Verify Certification
                </a>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">{certifications.length}</div>
                <p className="text-muted-foreground">Total Certifications</p>
              </div>
              <div className="glass rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">6</div>
                <p className="text-muted-foreground">Different Categories</p>
              </div>
              <div className="glass rounded-xl p-6 text-center">
                <div className="text-4xl font-bold text-primary mb-2">2024</div>
                <p className="text-muted-foreground">Latest Certification</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}

import { useState } from 'react'

export default Certifications