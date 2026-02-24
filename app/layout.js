import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Portfolio | Full Stack Developer',
  description: 'MS in Computer Science | Full Stack Developer | AI Enthusiast - Building intelligent systems and scalable software',
  keywords: ['portfolio', 'full stack developer', 'computer science', 'AI', 'machine learning', 'web development'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Portfolio | Full Stack Developer',
    description: 'MS in Computer Science | Full Stack Developer | AI Enthusiast',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="min-h-screen antialiased">
        <div className="flex flex-col min-h-screen">
          <Navigation />
          <main className="flex-1 pt-16">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}