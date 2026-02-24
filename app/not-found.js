'use client'

import { motion } from 'framer-motion'
import { Home, Search, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center animated-gradient">
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <div className="inline-block p-6 bg-primary/10 rounded-full mb-6">
                <Search className="w-16 h-16 text-primary" />
              </div>
              <h1 className="text-8xl md:text-9xl font-bold mb-4">
                <span className="gradient-text">404</span>
              </h1>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Page Not Found
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Oops! The page you're looking for seems to have wandered into the digital void.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/"
                className="group px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold magnetic-btn glow-hover flex items-center gap-2"
              >
                <Home className="w-5 h-5" />
                Go Home
              </Link>
              <button
                onClick={() => window.history.back()}
                className="px-8 py-4 glass rounded-lg font-semibold magnetic-btn hover:bg-muted transition-colors flex items-center gap-2"
              >
                <ArrowLeft className="w-5 h-5" />
                Go Back
              </button>
            </div>
          </motion.div>

          {/* Floating Elements */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
      </div>
    </div>
  )
}

export default NotFound