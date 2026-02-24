'use client'

import { motion } from 'framer-motion'
import { Code, Lightbulb, Rocket, Users } from 'lucide-react'
import PageTransition from '@/components/PageTransition'

const About = () => {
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
              About <span className="gradient-text">Me</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Passionate about building innovative solutions that make a difference
            </p>
          </motion.div>

          {/* Main Content */}
          <div className="max-w-4xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass rounded-2xl p-8 md:p-12 mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Professional Introduction</h2>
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

            {/* Academic Focus */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass rounded-2xl p-8 md:p-12 mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Academic Focus</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Artificial Intelligence & Machine Learning</h3>
                    <p className="text-muted-foreground">Exploring deep learning, neural networks, and their applications in solving complex problems</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Distributed Systems</h3>
                    <p className="text-muted-foreground">Designing and implementing scalable, fault-tolerant distributed architectures</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Software Engineering</h3>
                    <p className="text-muted-foreground">Best practices in software design, testing, and deployment</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Data Structures & Algorithms</h3>
                    <p className="text-muted-foreground">Advanced algorithmic problem-solving and optimization techniques</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Research Interests */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="glass rounded-2xl p-8 md:p-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Research Interests</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'Natural Language Processing',
                  'Computer Vision',
                  'Cloud Computing',
                  'DevOps & CI/CD',
                  'Web Performance Optimization',
                  'Blockchain Technology'
                ].map((interest, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="font-medium">{interest}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Values */}
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-center mb-12"
            >
              Core Values
            </motion.h2>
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
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}

export default About