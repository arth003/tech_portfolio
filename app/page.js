'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Linkedin, Mail, Code, Lightbulb, Rocket, Users, Briefcase, GraduationCap, Calendar, MapPin, Award, ExternalLink, CheckCircle2, Send, Phone, Twitter, Code2, Database, Globe } from 'lucide-react'
import { useEffect, useState } from 'react'

const Home = () => {
  const [mounted, setMounted] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setMounted(true)
  }, [])

  const roles = ['Full Stack Developer', 'AI Enthusiast', 'Problem Solver', 'Tech Innovator']
  const [currentRole, setCurrentRole] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const values = [
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code is my passion'
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Innovation',
      description: 'Always exploring new technologies and pushing boundaries'
    },
    {
      icon: <Rocket className="w-8 h-8" />,
      title: 'Performance',
      description: 'Optimizing systems for speed and efficiency'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Collaboration',
      description: 'Building great products through teamwork and communication'
    }
  ]

  const skillCategories = [
    {
      icon: <Code2 className="w-12 h-12" />,
      title: 'Frontend Development',
      skills: ['JavaScript', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS']
    },
    {
      icon: <Database className="w-12 h-12" />,
      title: 'Backend Development',
      skills: ['C/C++', 'C#', 'Python', '.Net Core', 'Node.js', 'PostgreSQL', 'MongoDB', 'Microsoft SQL Server', 'APIs']
    },
    {
      icon: <Globe className="w-12 h-12" />,
      title: 'Tools and Deployment',
      skills: ['Git', 'GitHub', 'Vercel', 'Docker', 'CI/CD Pipelines', 'Postman']
    }
  ]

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
    }
  ]

  const education = [
    {
      degree: 'Master of Science in Computer Science',
      institution: 'Stanford University',
      location: 'Stanford, CA',
      duration: '2023 - 2025',
      gpa: '3.9/4.0',
      coursework: [
        'Advanced Machine Learning',
        'Distributed Systems',
        'Cloud Computing Architecture',
        'Computer Vision',
        'Natural Language Processing'
      ],
      thesis: 'Optimizing Neural Network Architectures for Edge Computing'
    },
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University of California, Berkeley',
      location: 'Berkeley, CA',
      duration: '2019 - 2023',
      gpa: '3.8/4.0',
      coursework: [
        'Data Structures & Algorithms',
        'Database Systems',
        'Operating Systems',
        'Software Engineering',
        'Web Development'
      ]
    }
  ]

  const experience = [
    {
      role: 'Full Stack Developer Intern',
      company: 'Tech Innovations Inc.',
      location: 'San Francisco, CA',
      duration: 'Jun 2024 - Aug 2024',
      type: 'Internship',
      achievements: [
        'Developed and deployed 3 major features for the company\\'s SaaS platform, improving user engagement by 35%',
        'Optimized database queries reducing response time by 40% and improving overall application performance',
        'Collaborated with cross-functional teams to design and implement RESTful APIs serving 50K+ daily requests',
        'Implemented comprehensive unit and integration tests achieving 85% code coverage'
      ],
      technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'Docker']
    },
    {
      role: 'Software Engineering Intern',
      company: 'StartupXYZ',
      location: 'Palo Alto, CA',
      duration: 'Jun 2023 - Sep 2023',
      type: 'Internship',
      achievements: [
        'Built a real-time analytics dashboard using React and WebSocket, processing 1000+ events per second',
        'Designed and implemented microservices architecture improving system scalability and maintainability',
        'Integrated third-party APIs including Stripe for payments and SendGrid for email notifications',
        'Mentored 2 junior developers and conducted code reviews to maintain code quality standards'
      ],
      technologies: ['Next.js', 'Express', 'MongoDB', 'Redis', 'Kubernetes']
    },
    {
      role: 'Research Assistant',
      company: 'UC Berkeley AI Lab',
      location: 'Berkeley, CA',
      duration: 'Jan 2022 - May 2023',
      type: 'Research',
      achievements: [
        'Conducted research on computer vision algorithms for autonomous systems',
        'Developed Python scripts for data preprocessing and model training, reducing training time by 25%',
        'Co-authored 2 research papers presented at international conferences',
        'Collaborated with PhD students on cutting-edge ML research projects'
      ],
      technologies: ['Python', 'TensorFlow', 'PyTorch', 'OpenCV', 'Jupyter']
    }
  ]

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
    }
  ]

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)
    
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    
    setTimeout(() => {
      setIsSubmitted(false)
    }, 5000)
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden animated-gradient">
        <div className="absolute inset-0 grid-bg opacity-50" />
        
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-2 mb-6 text-sm font-medium bg-primary/10 text-primary rounded-full border border-primary/20">
                Welcome to my portfolio
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              Building <span className="gradient-text">Intelligent Systems</span>
              <br />
              & Scalable Software
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-muted-foreground mb-8 h-8"
            >
              <span className="inline-block">MS in Computer Science | </span>
              <motion.span
                key={currentRole}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="inline-block text-primary font-semibold"
              >
                {roles[currentRole]}
              </motion.span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            >
              <a
                href="#projects"
                className="group px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold magnetic-btn glow-hover flex items-center gap-2"
              >
                View Projects
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="px-8 py-4 glass rounded-lg font-semibold magnetic-btn hover:bg-muted transition-colors"
              >
                Contact Me
              </a>
              <button className="px-8 py-4 glass rounded-lg font-semibold magnetic-btn hover:bg-muted transition-colors flex items-center gap-2">
                <Download className="w-5 h-5" />
                Resume
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex items-center justify-center gap-6"
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-lg hover:bg-muted transition-colors glow-hover"
                aria-label="GitHub"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-lg hover:bg-muted transition-colors glow-hover"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="mailto:contact@example.com"
                className="p-3 glass rounded-lg hover:bg-muted transition-colors glow-hover"
                aria-label="Email"
              >
                <Mail className="w-6 h-6" />
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2"
          >
            <motion.div
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 bg-primary rounded-full"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Quick Highlights Section */}
      <section className="py-20 bg-background/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="glass rounded-xl p-8 text-center glow-hover"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary">5+</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Years Experience</h3>
              <p className="text-muted-foreground">Building innovative solutions</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="glass rounded-xl p-8 text-center glow-hover"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary">20+</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Projects Completed</h3>
              <p className="text-muted-foreground">From concept to deployment</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="glass rounded-xl p-8 text-center glow-hover"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary">10+</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Technologies</h3>
              <p className="text-muted-foreground">Mastered and counting</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 animated-gradient">
        <div className="absolute inset-0 grid-bg opacity-30" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Passionate about building innovative solutions that make a difference
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 md:p-12 mb-12"
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-6">Professional Introduction</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I'm a passionate Full Stack Developer currently pursuing my Master's in Computer Science. 
                  With a strong foundation in both frontend and backend technologies, I specialize in building 
                  scalable web applications that solve real-world problems.
                </p>
                <p>
                  My journey in technology began with a curiosity about how things work behind the scenes. 
                  This curiosity evolved into a deep passion for creating intelligent systems that leverage 
                  cutting-edge technologies like AI and machine learning.
                </p>
                <p>
                  I believe in continuous learning and staying updated with the latest industry trends. 
                  Whether it's exploring new frameworks, contributing to open-source projects, or building 
                  innovative solutions, I'm always eager to take on new challenges.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 md:p-12 mb-12"
            >
              <h3 className="text-2xl md:text-3xl font-bold mb-6">Academic Focus</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Artificial Intelligence & Machine Learning</h4>
                    <p className="text-muted-foreground">Exploring deep learning, neural networks, and their applications in solving complex problems</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Distributed Systems</h4>
                    <p className="text-muted-foreground">Designing and implementing scalable, fault-tolerant distributed architectures</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Software Engineering</h4>
                    <p className="text-muted-foreground">Best practices in software design, testing, and deployment</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="max-w-6xl mx-auto">
            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-center mb-12"
            >
              Core Values
            </motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-xl p-6 text-center glow-hover"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 text-primary">
                    {value.icon}
                  </div>
                  <h4 className="text-xl font-semibold mb-2">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-background/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-6" />
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Technologies and tools I've used to build real-world applications.
            </p>
          </motion.div>

          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8 border-2 border-primary/20 hover:border-primary/40 transition-all glow-hover"
              >
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-24 bg-gradient-to-b from-primary to-secondary rounded-2xl flex items-center justify-center text-primary-foreground">
                    {category.icon}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-center mb-6">{category.title}</h3>
                <div className="text-center">
                  <p className="text-muted-foreground leading-relaxed">
                    {category.skills.join(', ')}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 animated-gradient">
        <div className="absolute inset-0 grid-bg opacity-30" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A showcase of my work - from concept to deployment
            </p>
          </motion.div>

          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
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
                  <Code className="w-5 h-5 text-primary flex-shrink-0" />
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
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-background/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Education & <span className="gradient-text">Experience</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              My academic journey and professional experience
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-8"
            >
              <GraduationCap className="w-8 h-8 text-primary" />
              <h3 className="text-3xl font-bold">Education</h3>
            </motion.div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass rounded-xl p-8 glow-hover"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div className="mb-4 md:mb-0">
                      <h4 className="text-2xl font-bold mb-2">{edu.degree}</h4>
                      <p className="text-lg text-primary font-semibold mb-1">{edu.institution}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {edu.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {edu.duration}
                        </span>
                      </div>
                    </div>
                    <div className="text-left md:text-right">
                      <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-lg font-semibold">
                        GPA: {edu.gpa}
                      </span>
                    </div>
                  </div>

                  {edu.thesis && (
                    <div className="mb-4 p-4 bg-muted/30 rounded-lg">
                      <p className="text-sm font-semibold mb-1">Thesis:</p>
                      <p className="text-muted-foreground">{edu.thesis}</p>
                    </div>
                  )}

                  <div>
                    <p className="text-sm font-semibold mb-2">Relevant Coursework:</p>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course, courseIndex) => (
                        <span
                          key={courseIndex}
                          className="px-3 py-1 text-xs bg-muted/50 rounded-full"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-8"
            >
              <Briefcase className="w-8 h-8 text-primary" />
              <h3 className="text-3xl font-bold">Professional Experience</h3>
            </motion.div>

            <div className="relative">
              <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary" />

              <div className="space-y-8">
                {experience.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative pl-8 md:pl-20"
                  >
                    <div className="absolute left-0 md:left-6 top-0 w-5 h-5 bg-primary rounded-full border-4 border-background glow" />

                    <div className="glass rounded-xl p-8 glow-hover">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div className="mb-4 md:mb-0">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="text-2xl font-bold">{exp.role}</h4>
                            <span className="px-3 py-1 text-xs font-semibold bg-secondary/20 text-secondary rounded-full">
                              {exp.type}
                            </span>
                          </div>
                          <p className="text-lg text-primary font-semibold mb-1">{exp.company}</p>
                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {exp.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {exp.duration}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, achIndex) => (
                            <li key={achIndex} className="flex items-start gap-3 text-muted-foreground">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                              <span className="text-sm leading-relaxed">{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-sm font-semibold mb-2">Technologies Used:</p>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="px-3 py-1 text-xs font-medium bg-muted/50 rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 animated-gradient">
        <div className="absolute inset-0 grid-bg opacity-30" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Certifications & <span className="gradient-text">Awards</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional certifications and achievements demonstrating expertise
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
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
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-background/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Let's discuss your next project or just say hello
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="mb-8">
                <h3 className="text-3xl font-bold mb-4">Let's Connect</h3>
                <p className="text-muted-foreground leading-relaxed">
                  I'm always open to discussing new projects, creative ideas, or opportunities 
                  to be part of your vision. Whether you have a question or just want to say hi, 
                  feel free to reach out!
                </p>
              </div>

              <div className="space-y-6 mb-8">
                <div className="glass rounded-xl p-6 glow-hover">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Email</p>
                      <a href="mailto:contact@example.com" className="font-semibold hover:text-primary transition-colors">
                        contact@example.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="glass rounded-xl p-6 glow-hover">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Phone</p>
                      <a href="tel:+11234567890" className="font-semibold hover:text-primary transition-colors">
                        +1 (123) 456-7890
                      </a>
                    </div>
                  </div>
                </div>

                <div className="glass rounded-xl p-6 glow-hover">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Location</p>
                      <p className="font-semibold">San Francisco, CA</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-4">Follow me on social media</p>
                <div className="flex items-center gap-4">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 glass rounded-lg flex items-center justify-center hover:bg-muted transition-colors glow-hover"
                    aria-label="GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 glass rounded-lg flex items-center justify-center hover:bg-muted transition-colors glow-hover"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 glass rounded-lg flex items-center justify-center hover:bg-muted transition-colors glow-hover"
                    aria-label="Twitter"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-6">Send a Message</h3>

                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-primary/10 border border-primary/30 rounded-lg text-primary"
                  >
                    <p className="font-semibold">Message sent successfully!</p>
                    <p className="text-sm">I'll get back to you as soon as possible.</p>
                  </motion.div>
                )}

                <div className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-muted/50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all ${
                        errors.name ? 'border-destructive' : 'border-border'
                      }`}
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-destructive">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-muted/50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all ${
                        errors.email ? 'border-destructive' : 'border-border'
                      }`}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-destructive">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className={`w-full px-4 py-3 bg-muted/50 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none ${
                        errors.message ? 'border-destructive' : 'border-border'
                      }`}
                      placeholder="Tell me about your project or just say hello..."
                    />
                    {errors.message && (
                      <p className="mt-1 text-sm text-destructive">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold magnetic-btn glow-hover flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
