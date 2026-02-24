'use client'

import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react'
import PageTransition from '@/components/PageTransition'

const Experience = () => {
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
        'Developed and deployed 3 major features for the company\'s SaaS platform, improving user engagement by 35%',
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
    },
    {
      role: 'Web Developer',
      company: 'Freelance',
      location: 'Remote',
      duration: 'Jan 2021 - Dec 2022',
      type: 'Freelance',
      achievements: [
        'Delivered 15+ web projects for various clients including e-commerce sites and portfolio websites',
        'Managed full project lifecycle from requirements gathering to deployment and maintenance',
        'Achieved 100% client satisfaction rate with on-time delivery and quality deliverables',
        'Built responsive, accessible websites following modern web standards and best practices'
      ],
      technologies: ['React', 'WordPress', 'JavaScript', 'HTML/CSS', 'PHP']
    }
  ]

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
              Education & <span className="gradient-text">Experience</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              My academic journey and professional experience
            </p>
          </motion.div>

          {/* Education Section */}
          <div className="max-w-5xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 mb-8"
            >
              <GraduationCap className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold">Education</h2>
            </motion.div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="glass rounded-xl p-8 glow-hover"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div className="mb-4 md:mb-0">
                      <h3 className="text-2xl font-bold mb-2">{edu.degree}</h3>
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

          {/* Experience Section */}
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-8"
            >
              <Briefcase className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold">Professional Experience</h2>
            </motion.div>

            <div className="relative">
              {/* Timeline line */}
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
                    {/* Timeline dot */}
                    <div className="absolute left-0 md:left-6 top-0 w-5 h-5 bg-primary rounded-full border-4 border-background glow" />

                    <div className="glass rounded-xl p-8 glow-hover">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                        <div className="mb-4 md:mb-0">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-2xl font-bold">{exp.role}</h3>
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
      </div>
    </PageTransition>
  )
}

export default Experience