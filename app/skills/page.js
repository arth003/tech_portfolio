'use client'

import { motion } from 'framer-motion'
import { Code2, Database, Cloud, Wrench, Brain, Layers } from 'lucide-react'
import PageTransition from '@/components/PageTransition'

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: 'Programming Languages',
      skills: [
        { name: 'JavaScript', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'Python', level: 88 },
        { name: 'Java', level: 80 },
        { name: 'C++', level: 75 },
        { name: 'Go', level: 70 }
      ]
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: 'Frameworks & Libraries',
      skills: [
        { name: 'React', level: 92 },
        { name: 'Next.js', level: 90 },
        { name: 'Node.js', level: 88 },
        { name: 'Express', level: 85 },
        { name: 'Django', level: 80 },
        { name: 'FastAPI', level: 82 }
      ]
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: 'Databases',
      skills: [
        { name: 'MongoDB', level: 88 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'MySQL', level: 83 },
        { name: 'Redis', level: 80 },
        { name: 'Elasticsearch', level: 75 }
      ]
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: 'DevOps & Cloud',
      skills: [
        { name: 'AWS', level: 85 },
        { name: 'Docker', level: 88 },
        { name: 'Kubernetes', level: 80 },
        { name: 'CI/CD', level: 83 },
        { name: 'GitHub Actions', level: 85 },
        { name: 'Terraform', level: 75 }
      ]
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Tools & Technologies',
      skills: [
        { name: 'Git', level: 92 },
        { name: 'VS Code', level: 95 },
        { name: 'Postman', level: 88 },
        { name: 'Figma', level: 80 },
        { name: 'Jira', level: 85 }
      ]
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI/ML Technologies',
      skills: [
        { name: 'TensorFlow', level: 78 },
        { name: 'PyTorch', level: 75 },
        { name: 'OpenAI APIs', level: 85 },
        { name: 'LangChain', level: 80 },
        { name: 'Scikit-learn', level: 82 }
      ]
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
              Technical <span className="gradient-text">Skills</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive overview of my technical expertise and proficiencies
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                className="glass rounded-2xl p-8 glow-hover"
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                    {category.icon}
                  </div>
                  <h2 className="text-2xl font-bold">{category.title}</h2>
                </div>

                {/* Skills List */}
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: skillIndex * 0.1 }}
                          viewport={{ once: true }}
                          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mt-16 glass rounded-2xl p-8 text-center"
          >
            <h3 className="text-2xl font-bold mb-4">Always Learning</h3>
            <p className="text-muted-foreground">
              Technology evolves rapidly, and so do I. I'm constantly exploring new tools, 
              frameworks, and methodologies to stay at the forefront of software development. 
              Currently diving deeper into system design, microservices architecture, and advanced AI applications.
            </p>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}

export default Skills