# 🚀 Personal Portfolio Website

A modern, futuristic personal portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. Features smooth animations, glassmorphism effects, and a premium tech-inspired design.

## ✨ Features

### 🎨 Design
- **Futuristic Dark Theme** - Deep navy/black background with electric blue and purple accents
- **Glassmorphism Effects** - Beautiful frosted glass cards with blur effects
- **Gradient Text & Glow Effects** - Eye-catching gradient text and hover glow animations
- **Responsive Design** - Fully responsive across all devices (mobile, tablet, desktop)
- **Dark/Light Mode Toggle** - Switch between dark and light themes

### 🎭 Animations
- **Smooth Page Transitions** - Framer Motion powered page transitions
- **Scroll Animations** - Elements animate into view as you scroll
- **Hover Effects** - Magnetic button effects and glow on hover
- **Typing Animation** - Rotating roles on the hero section
- **Progress Bars** - Animated skill proficiency bars
- **Loading States** - Smooth loading animations for forms

### 📄 Pages

1. **Home (Hero Page)**
   - Large heading with gradient text
   - Animated role cycling (Full Stack Developer, AI Enthusiast, etc.)
   - CTA buttons (View Projects, Contact, Resume)
   - Social links (GitHub, LinkedIn, Email)
   - Quick stats section (Years Experience, Projects, Technologies)
   - Animated background with gradient and grid overlay

2. **About Me**
   - Professional introduction
   - Academic focus areas
   - Research interests
   - Core values with icons
   - Glassmorphic card layout

3. **Skills**
   - 6 skill categories:
     - Programming Languages (JavaScript, TypeScript, Python, Java, C++, Go)
     - Frameworks & Libraries (React, Next.js, Node.js, Express, Django, FastAPI)
     - Databases (MongoDB, PostgreSQL, MySQL, Redis, Elasticsearch)
     - DevOps & Cloud (AWS, Docker, Kubernetes, CI/CD, GitHub Actions, Terraform)
     - Tools & Technologies (Git, VS Code, Postman, Figma, Jira)
     - AI/ML Technologies (TensorFlow, PyTorch, OpenAI APIs, LangChain, Scikit-learn)
   - Animated progress bars showing proficiency levels
   - Icon-based category headers

4. **Projects**
   - Featured projects showcase
   - Filter by technology (React, Next.js, Python, Node.js, MongoDB, AI/ML)
   - Project cards with:
     - Title and description
     - Tech stack tags
     - GitHub and live demo links
     - Featured badge for highlighted projects
   - 8 sample projects included

5. **Experience**
   - **Education Section:**
     - MS in Computer Science (Stanford University)
     - BS in Computer Science (UC Berkeley)
     - GPA, coursework, and thesis information
   - **Professional Experience:**
     - Timeline-based layout
     - 4 positions (Internships, Research, Freelance)
     - Achievements and responsibilities
     - Technologies used

6. **Certifications**
   - 9 professional certifications
   - Filter by category (Cloud Computing, Web Development, AI/ML, DevOps, Database, Data Science)
   - Verification links
   - Stats section (Total certifications, Categories, Latest year)
   - Organized in a grid layout with badges

7. **Contact**
   - **Contact Information:**
     - Email, Phone, Location
     - Social media links (GitHub, LinkedIn, Twitter)
   - **Contact Form:**
     - Name, Email, Message fields
     - Form validation
     - Success/error states
     - Submit animation
   - Split layout design

8. **404 Page**
   - Custom "Page Not Found" design
   - Large 404 with gradient text
   - "Go Home" and "Go Back" buttons
   - Animated background elements

## 🛠 Tech Stack

- **Framework:** Next.js 14.2.3 (App Router)
- **Language:** JavaScript (ready for TypeScript)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion 11.0.0
- **UI Components:** Radix UI (via shadcn/ui)
- **Icons:** Lucide React
- **Theme Management:** Custom CSS variables
- **Database:** MongoDB (ready for dynamic content)

## 📦 Project Structure

```
/app
├── app/
│   ├── page.js                 # Home page
│   ├── layout.js               # Root layout
│   ├── globals.css             # Global styles
│   ├── about/page.js           # About page
│   ├── skills/page.js          # Skills page
│   ├── projects/page.js        # Projects page
│   ├── experience/page.js      # Experience page
│   ├── certifications/page.js  # Certifications page
│   ├── contact/page.js         # Contact page
│   └── not-found.js            # 404 page
├── components/
│   ├── Navigation.js           # Header navigation
│   ├── Footer.js               # Footer component
│   └── PageTransition.js       # Page transition wrapper
├── lib/
│   └── utils/                  # Utility functions
├── package.json                # Dependencies
├── tailwind.config.js          # Tailwind configuration
└── README.md                   # This file
```

## 🎨 Design System

### Color Palette
```css
--background: Deep dark navy (#0B0F19)
--foreground: Soft white (#E6EDF3)
--primary: Electric blue (#06b6d4)
--secondary: Purple (#a855f7)
--muted: Gray-blue tones
```

### Custom Classes
- `.gradient-text` - Gradient text effect (blue to purple)
- `.glass` - Glassmorphism effect with backdrop blur
- `.glow` - Box shadow glow effect
- `.glow-hover` - Glow effect on hover
- `.magnetic-btn` - Magnetic button effect
- `.animated-gradient` - Animated gradient background
- `.grid-bg` - Grid pattern background

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- Yarn package manager

### Installation

1. Install dependencies:
```bash
yarn install
```

2. Start the development server:
```bash
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
yarn build
yarn start
```

## 🎯 Customization Guide

### Personal Information

1. **Update Navigation & Branding** (`/app/components/Navigation.js`)
   - Change logo text in the navigation

2. **Hero Section** (`/app/app/page.js`)
   - Update main heading and roles
   - Change social links
   - Modify stats (Years Experience, Projects, Technologies)

3. **About Page** (`/app/app/about/page.js`)
   - Edit professional introduction
   - Update academic focus areas
   - Modify research interests
   - Change core values

4. **Skills Page** (`/app/app/skills/page.js`)
   - Update skill categories and proficiency levels
   - Add or remove technologies

5. **Projects Page** (`/app/app/projects/page.js`)
   - Replace sample projects with your actual projects
   - Update GitHub and demo links
   - Modify tech stack tags

6. **Experience Page** (`/app/app/experience/page.js`)
   - Update education details (university, degree, GPA, coursework)
   - Edit work experience (roles, companies, achievements)

7. **Certifications Page** (`/app/app/certifications/page.js`)
   - Add your actual certifications
   - Update verification links

8. **Contact Page** (`/app/app/contact/page.js`)
   - Update contact information (email, phone, location)
   - Change social media links
   - Configure form submission (currently simulated)

### Theme Customization

Edit `/app/app/globals.css` to change colors:
```css
:root {
  --background: 222 47% 11%;      /* Dark navy */
  --primary: 199 89% 48%;         /* Electric blue */
  --secondary: 271 91% 65%;       /* Purple */
  /* ... other colors */
}
```

### SEO & Metadata

Update `/app/app/layout.js`:
```javascript
export const metadata = {
  title: 'Your Name | Portfolio',
  description: 'Your custom description',
  keywords: ['your', 'keywords'],
  // ... other metadata
}
```

## 📱 Responsive Breakpoints

- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px
- **Large Desktop:** > 1400px (max container width)

## ⚡ Performance Optimizations

- Server-side rendering with Next.js App Router
- Optimized animations with Framer Motion
- Lazy loading of components
- Minimal JavaScript bundle size
- CSS-based animations where possible
- Image optimization ready (add next/image)

## 🌐 Deployment

This portfolio is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy with default settings

The site will be live at: `https://your-domain.vercel.app`

## 🔒 Environment Variables

Currently, the portfolio doesn't require any API keys or environment variables for the static pages. If you want to add a functional contact form, you'll need to:

1. Set up email service (e.g., EmailJS, SendGrid)
2. Add API keys to `.env.local`
3. Create an API route for form submission

## 📝 TODO / Future Enhancements

- [ ] Add blog section
- [ ] Integrate with CMS (Sanity, Contentful)
- [ ] Add real-time contact form submission
- [ ] Add testimonials section
- [ ] Implement analytics (Google Analytics, Plausible)
- [ ] Add project case studies with detailed pages
- [ ] Create downloadable resume PDF
- [ ] Add multi-language support
- [ ] Implement search functionality
- [ ] Add animations for project filtering

## 🤝 Contributing

This is a personal portfolio template. Feel free to fork and customize for your own use!

## 📄 License

MIT License - feel free to use this template for your own portfolio.

## 🙏 Acknowledgments

- Design inspiration from modern portfolio trends
- Built with Next.js, Tailwind CSS, and Framer Motion
- Icons from Lucide React
- UI components from Radix UI

## 📞 Support

For questions or issues, please open an issue on GitHub or contact via the portfolio contact form.

---

**Built with ❤️ using Next.js and modern web technologies**

Live Preview: [View Portfolio](https://tech-portfolio-hub-18.preview.emergentagent.com)
