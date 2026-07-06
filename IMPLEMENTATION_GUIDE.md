# Technical Implementation Guide: GitHub Portfolio Remake

---

## QUICK REFERENCE: Site Structure

```
pada-portfolio/
├── public/
│   ├── images/
│   │   ├── profile.jpg (240×240px)
│   │   ├── projects/
│   │   │   ├── wxr-thumb.jpg
│   │   │   ├── jj-thumb.jpg
│   │   │   ├── unpuzzled-thumb.jpg
│   │   │   ├── wow-thumb.jpg
│   │   │   └── bumpboon-thumb.jpg
│   │   └── icons/
│   │       ├── linkedin.svg
│   │       ├── itch.svg
│   │       └── facebook.svg
│   ├── favicon.ico
│   └── resume.pdf
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── TechBadge.tsx
│   │   └── SocialLinks.tsx
│   ├── pages/
│   │   ├── index.tsx (home)
│   │   ├── about.tsx
│   │   ├── contact.tsx
│   │   └── projects/
│   │       ├── [slug].tsx
│   │       ├── wxr.tsx
│   │       ├── jj.tsx
│   │       ├── unpuzzled.tsx
│   │       ├── wow.tsx
│   │       └── bumpboon.tsx
│   ├── styles/
│   │   ├── globals.css
│   │   ├── Home.module.css
│   │   └── projects.module.css
│   ├── data/
│   │   └── projects.json
│   └── lib/
│       └── emailService.ts
├── .github/
│   └── workflows/
│       └── deploy.yml
├── next.config.js
├── tsconfig.json
├── package.json
└── README.md
```

---

## PHASE 1: GitHub Repository Setup

### 1.1 Create Repository
```bash
# Create new public repository
# Name: pada-portfolio
# Description: Gameplay Programmer & Technical Designer Portfolio
# Add .gitignore (Node.js)
# Add MIT License
```

### 1.2 Configure GitHub Pages
1. Go to Settings → Pages
2. Source: Deploy from branch
3. Branch: `main` (or `gh-pages`)
4. Directory: `/ (root)` or `/out` (if static export)
5. Custom domain: (optional, if you have one)
6. Enforce HTTPS: ✅ Checked

### 1.3 Repository Settings
```
Visibility: Public
About: "Gameplay Programmer & Technical Designer Portfolio"
Topics: gamedev, game-programming, portfolio, unreal-engine, unity
```

---

## PHASE 2: Frontend Setup (Next.js)

### 2.1 Initialize Project
```bash
npx create-next-app@latest pada-portfolio --typescript
# ✅ TypeScript: Yes
# ✅ ESLint: Yes
# ✅ Tailwind CSS: Yes (optional, or use CSS modules)
# ✅ App Router: Yes
# ❌ src/ directory: Choose based on preference
```

### 2.2 Install Dependencies
```bash
cd pada-portfolio
npm install
# No additional packages needed for basic setup
# Optional: npm install nodemailer (for contact form)
```

### 2.3 Project Configuration
**File: `next.config.js`**
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Static site generation for GitHub Pages
  images: {
    unoptimized: true, // Required for static export
  },
  basePath: '', // If using custom domain
};

module.exports = nextConfig;
```

**File: `package.json` (scripts)**
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build && next export",
    "export": "next export",
    "start": "next start",
    "lint": "next lint"
  }
}
```

---

## PHASE 3: Page Structure & Components

### 3.1 Global Styles
**File: `src/app/globals.css`**
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --bg-primary: #0a0e27;
  --bg-secondary: #151b3a;
  --text-primary: #e8eef5;
  --text-secondary: #a8b3c1;
  --accent: #6366f1;
  --accent-hover: #7c3aed;
  --border: #2d3748;
}

body {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
  font-size: 16px;
}

a {
  color: var(--accent);
  text-decoration: none;
  transition: color 0.2s ease;
}

a:hover {
  color: var(--accent-hover);
}

/* Typography */
h1 {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

h2 {
  font-size: 1.875rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
}

h3 {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

p {
  margin-bottom: 1rem;
  color: var(--text-secondary);
}

/* Container */
.container {
  max-width: 1024px;
  margin: 0 auto;
  padding: 0 2rem;
}

/* Responsive */
@media (max-width: 768px) {
  .container {
    padding: 0 1rem;
  }
  
  h1 {
    font-size: 1.875rem;
  }
  
  h2 {
    font-size: 1.5rem;
  }
}
```

### 3.2 Header Component
**File: `src/components/Header.tsx`**
```typescript
'use client';

import Link from 'next/link';
import { useState } from 'react';
import styles from './Header.module.css';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          Pada Cherdchoothai
        </Link>
        
        <button 
          className={styles.menuButton}
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>

        <nav className={`${styles.nav} ${isOpen ? styles.open : ''}`}>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
```

**File: `src/components/Header.module.css`**
```css
.header {
  background-color: var(--bg-secondary);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
}

.container {
  max-width: 1024px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
}

.nav {
  display: flex;
  gap: 2rem;
  list-style: none;
}

.nav a {
  color: var(--text-secondary);
  transition: color 0.2s;
}

.nav a:hover {
  color: var(--accent);
}

.menuButton {
  display: none;
  background: none;
  border: none;
  color: var(--text-primary);
  font-size: 1.5rem;
  cursor: pointer;
}

@media (max-width: 768px) {
  .menuButton {
    display: block;
  }

  .nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    background-color: var(--bg-secondary);
    border-bottom: 1px solid var(--border);
    padding: 1rem;
    gap: 1rem;
  }

  .nav.open {
    display: flex;
  }
}
```

### 3.3 Footer Component
**File: `src/components/Footer.tsx`**
```typescript
'use client';

import { SocialLinks } from './SocialLinks';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <SocialLinks />
        <p>© {currentYear} Pada Cherdchoothai. All rights reserved.</p>
      </div>
    </footer>
  );
}
```

**File: `src/components/Footer.module.css`**
```css
.footer {
  background-color: var(--bg-secondary);
  border-top: 1px solid var(--border);
  margin-top: 4rem;
  padding: 2rem;
  text-align: center;
}

.container {
  max-width: 1024px;
  margin: 0 auto;
}

.footer p {
  margin-top: 1rem;
  color: var(--text-secondary);
  font-size: 0.875rem;
}
```

### 3.4 ProjectCard Component
**File: `src/components/ProjectCard.tsx`**
```typescript
import Link from 'next/link';
import Image from 'next/image';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  slug: string;
  title: string;
  year: number;
  image: string;
  description: string;
  tags: string[];
}

export default function ProjectCard({
  slug,
  title,
  year,
  image,
  description,
  tags,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`}>
      <div className={styles.card}>
        <div className={styles.imageWrapper}>
          <Image
            src={image}
            alt={title}
            width={300}
            height={200}
            className={styles.image}
          />
        </div>
        <div className={styles.content}>
          <h3>{title}</h3>
          <p className={styles.year}>{year}</p>
          <p className={styles.description}>{description}</p>
          <div className={styles.tags}>
            {tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
```

**File: `src/components/ProjectCard.module.css`**
```css
.card {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;
}

.card:hover {
  border-color: var(--accent);
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(99, 102, 241, 0.1);
}

.imageWrapper {
  width: 100%;
  height: 200px;
  overflow: hidden;
  background-color: var(--bg-primary);
}

.image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.card:hover .image {
  transform: scale(1.05);
}

.content {
  padding: 1.5rem;
}

.content h3 {
  margin-bottom: 0.5rem;
}

.year {
  color: var(--text-secondary);
  font-size: 0.875rem;
  margin-bottom: 0.5rem;
}

.description {
  font-size: 0.95rem;
  margin-bottom: 1rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  display: inline-block;
  background-color: rgba(99, 102, 241, 0.1);
  color: var(--accent);
  padding: 0.25rem 0.75rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 500;
}
```

### 3.5 SocialLinks Component
**File: `src/components/SocialLinks.tsx`**
```typescript
import Link from 'next/link';
import styles from './SocialLinks.module.css';

interface Social {
  name: string;
  url: string;
  icon: string;
}

export function SocialLinks() {
  const socials: Social[] = [
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/pada-cherdchoothai',
      icon: '💼',
    },
    {
      name: 'itch.io',
      url: 'https://arkudada.itch.io',
      icon: '🎮',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/arkudada',
      icon: '⚙️',
    },
    {
      name: 'Facebook',
      url: 'https://facebook.com/profile.php?id=100001097817841',
      icon: '👥',
    },
  ];

  return (
    <div className={styles.socials}>
      {socials.map((social) => (
        <Link
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          title={social.name}
          className={styles.link}
        >
          <span className={styles.icon}>{social.icon}</span>
        </Link>
      ))}
    </div>
  );
}
```

**File: `src/components/SocialLinks.module.css`**
```css
.socials {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: var(--bg-primary);
  border: 1px solid var(--border);
  transition: all 0.2s ease;
}

.link:hover {
  border-color: var(--accent);
  background-color: rgba(99, 102, 241, 0.1);
}

.icon {
  font-size: 1.5rem;
}
```

---

## PHASE 4: Pages

### 4.1 Home Page
**File: `src/app/page.tsx`**
```typescript
import { ProjectCard } from '@/components/ProjectCard';
import { SocialLinks } from '@/components/SocialLinks';
import styles from './page.module.css';
import { projects } from '@/data/projects';

export const metadata = {
  title: 'Pada Cherdchoothai - Gameplay Programmer & Technical Designer',
  description: 'Portfolio of a gameplay programmer specializing in game systems, engine development, and technical design.',
};

export default function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.profile}>
            <img
              src="/images/profile.jpg"
              alt="Pada Cherdchoothai"
              className={styles.avatar}
            />
            <h1>Pada Cherdchoothai</h1>
            <p className={styles.subtitle}>
              Gameplay Programmer & Technical Designer
            </p>
            <SocialLinks />
          </div>
        </div>
      </section>

      <section className={styles.projects}>
        <div className={styles.container}>
          <h2>Featured Projects</h2>
          <div className={styles.grid}>
            {projects.map((project) => (
              <ProjectCard key={project.slug} {...project} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
```

**File: `src/app/page.module.css`**
```css
.hero {
  padding: 4rem 2rem;
  text-align: center;
  background: linear-gradient(
    135deg,
    rgba(99, 102, 241, 0.05) 0%,
    rgba(124, 58, 237, 0.05) 100%
  );
  border-bottom: 1px solid var(--border);
}

.container {
  max-width: 1024px;
  margin: 0 auto;
}

.profile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.avatar {
  width: 240px;
  height: 240px;
  border-radius: 50%;
  border: 2px solid var(--accent);
  object-fit: cover;
}

.subtitle {
  font-size: 1.25rem;
  color: var(--text-secondary);
  margin-bottom: 2rem;
}

.projects {
  padding: 4rem 2rem;
}

.projects h2 {
  margin-bottom: 2rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

@media (max-width: 768px) {
  .avatar {
    width: 180px;
    height: 180px;
  }

  .grid {
    grid-template-columns: 1fr;
  }
}
```

### 4.2 About Page
**File: `src/app/about/page.tsx`**
```typescript
import Image from 'next/image';
import Link from 'next/link';
import styles from './about.module.css';

export const metadata = {
  title: 'About - Pada Cherdchoothai',
};

const technologies = [
  'Unreal Engine',
  'Unity',
  'C++',
  'C#',
  'Python',
  'Java',
  'Perforce',
];

export default function About() {
  return (
    <main>
      <section className={styles.about}>
        <div className={styles.container}>
          <h1>About Me</h1>
          
          <div className={styles.content}>
            <div className={styles.bio}>
              <p>
                I'm a design-focused computer scientist graduating from DigiPen
                Institute of Technology in April 2025 with a degree in Computer
                Science and Game Design.
              </p>
              
              <p>
                I love to find practical and creative solutions to complex design
                problems. I have experience as a Gameplay Programmer, Technical
                Designer, and Technical Lead across various game development
                projects using different engines and technologies.
              </p>

              <h2>Education</h2>
              <p>
                <strong>Bachelor's Degree</strong><br />
                Computer Science & Game Design<br />
                DigiPen Institute of Technology (Graduating April 2025)
              </p>

              <h2>Technical Skills</h2>
              <div className={styles.skills}>
                {technologies.map((tech) => (
                  <div key={tech} className={styles.skillBadge}>
                    {tech}
                  </div>
                ))}
              </div>

              <h2>Interests</h2>
              <p>
                Outside of work, I enjoy collecting and hosting board games with
                friends, exploring game design through analog games.
              </p>

              <div className={styles.cta}>
                <Link href="/resume.pdf" className={styles.button}>
                  Download Resume
                </Link>
                <Link href="/contact" className={styles.buttonSecondary}>
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
```

**File: `src/app/about/about.module.css`**
```css
.about {
  padding: 4rem 2rem;
}

.container {
  max-width: 800px;
  margin: 0 auto;
}

.content {
  margin-top: 2rem;
}

.bio p {
  margin-bottom: 1.5rem;
  font-size: 1.05rem;
  line-height: 1.8;
}

.bio h2 {
  margin-top: 2rem;
  margin-bottom: 1rem;
}

.skills {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 2rem;
}

.skillBadge {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border);
  padding: 0.75rem 1.5rem;
  border-radius: 0.25rem;
  font-weight: 500;
  color: var(--accent);
}

.cta {
  display: flex;
  gap: 1rem;
  margin-top: 3rem;
}

.button,
.buttonSecondary {
  padding: 0.875rem 1.75rem;
  border-radius: 0.375rem;
  font-weight: 600;
  display: inline-block;
  transition: all 0.2s ease;
}

.button {
  background-color: var(--accent);
  color: white;
}

.button:hover {
  background-color: var(--accent-hover);
}

.buttonSecondary {
  background-color: transparent;
  border: 1px solid var(--accent);
  color: var(--accent);
}

.buttonSecondary:hover {
  background-color: rgba(99, 102, 241, 0.1);
}

@media (max-width: 768px) {
  .cta {
    flex-direction: column;
  }

  .button,
  .buttonSecondary {
    width: 100%;
    text-align: center;
  }
}
```

### 4.3 Contact Page
**File: `src/app/contact/page.tsx`**
```typescript
'use client';

import { useState } from 'react';
import { SocialLinks } from '@/components/SocialLinks';
import styles from './contact.module.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Sending...');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('Message sent successfully!');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('Failed to send message. Please try again.');
      }
    } catch {
      setStatus('Error sending message. Please contact directly.');
    }
  };

  return (
    <main>
      <section className={styles.contact}>
        <div className={styles.container}>
          <h1>Get in Touch</h1>
          <p className={styles.intro}>
            Have questions about my work or interested in opportunities?
            Reach out using any of the methods below.
          </p>

          <div className={styles.grid}>
            <div className={styles.contactInfo}>
              <h2>Contact Methods</h2>
              
              <div className={styles.method}>
                <h3>Email</h3>
                <a href="mailto:pada.ccth@gmail.com">pada.ccth@gmail.com</a>
              </div>

              <div className={styles.method}>
                <h3>Social Media</h3>
                <SocialLinks />
              </div>

              <div className={styles.method}>
                <h3>Response Time</h3>
                <p>I typically respond within 24-48 hours.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className={styles.button}>
                Send Message
              </button>

              {status && <p className={styles.status}>{status}</p>}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
```

**File: `src/app/contact/contact.module.css`**
```css
.contact {
  padding: 4rem 2rem;
}

.container {
  max-width: 1024px;
  margin: 0 auto;
}

.intro {
  font-size: 1.125rem;
  margin-bottom: 3rem;
  text-align: center;
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}

.contactInfo h2 {
  margin-bottom: 1.5rem;
}

.method {
  margin-bottom: 2rem;
}

.method h3 {
  margin-bottom: 0.5rem;
}

.method a {
  display: inline-block;
  padding: 0.5rem 0;
  color: var(--accent);
  word-break: break-all;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  background-color: var(--bg-secondary);
  padding: 2rem;
  border-radius: 0.5rem;
  border: 1px solid var(--border);
}

.formGroup {
  display: flex;
  flex-direction: column;
}

.formGroup label {
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.formGroup input,
.formGroup textarea {
  padding: 0.75rem;
  border: 1px solid var(--border);
  border-radius: 0.375rem;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: inherit;
}

.formGroup input:focus,
.formGroup textarea:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.1);
}

.button {
  padding: 0.875rem 1.75rem;
  background-color: var(--accent);
  color: white;
  border: none;
  border-radius: 0.375rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.button:hover {
  background-color: var(--accent-hover);
}

.status {
  text-align: center;
  padding: 1rem;
  border-radius: 0.375rem;
  background-color: rgba(99, 102, 241, 0.1);
  color: var(--accent);
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .form {
    padding: 1.5rem;
  }
}
```

---

## PHASE 5: Project Data Structure

**File: `src/data/projects.ts`**
```typescript
export interface Project {
  slug: string;
  title: string;
  year: number;
  shortDescription: string;
  fullDescription: string;
  image: string;
  technologies: string[];
  role: string[];
  team?: string;
  teamSize?: number;
  links: {
    itch?: string;
    github?: string;
    website?: string;
  };
  highlights: string[];
  challenge?: string;
  solution?: string;
}

export const projects: Project[] = [
  {
    slug: 'wxr',
    title: 'World X Recipe',
    year: 2025,
    shortDescription: 'Arcade-inspired alien abduction game for Global Game Jam 2025',
    fullDescription: 'An arcade-inspired alien abduction game created for Global Game Jam 2025 under the "Bubble" theme. Developed in Unity 3D with Team Byte.bak.',
    image: '/images/projects/wxr-thumb.jpg',
    technologies: ['Unity 3D', 'C#', 'Git'],
    role: ['Gameplay Programmer', 'Technical Designer'],
    team: 'Team Byte.bak',
    links: {
      itch: 'https://arkudada.itch.io/wxr',
    },
    highlights: [
      'Rapid prototyping for game jam',
      'Modular code architecture',
      'Player controller & AI systems',
      'Object spawning system',
    ],
  },
  // ... more projects
];
```

---

## PHASE 6: Build & Deploy

### 6.1 Build Command
```bash
npm run build
```

This generates static HTML files in `.next/out/` directory.

### 6.2 GitHub Actions Workflow
**File: `.github/workflows/deploy.yml`**
```yaml
name: Build and Deploy

on:
  push:
    branches: ['main']
  pull_request:
    branches: ['main']

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - run: npm ci
      - run: npm run build
      
      - uses: actions/upload-pages-artifact@v2
        with:
          path: './out'
  
  deploy:
    needs: build
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/deploy-pages@v2
        id: deployment
```

### 6.3 Deployment Steps
```bash
# 1. Commit and push to main
git add .
git commit -m "Initial portfolio setup"
git push origin main

# 2. GitHub Actions automatically builds and deploys
# 3. Check Actions tab for deployment status
# 4. Site available at: https://pada-portfolio.github.io
#    or custom domain after DNS setup
```

---

## OPTIONAL ENHANCEMENTS

### Blog System
Add `src/app/blog/[slug]/page.tsx` for postmortems and articles.

### Video Embeds
```tsx
// YouTube Private Video Component
<iframe
  width="100%"
  height="400"
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="Project Video"
  frameBorder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowFullScreen
/>
```

### Animation Library
Install Framer Motion for page transitions:
```bash
npm install framer-motion
```

### Analytics
Add to `src/app/layout.tsx`:
```typescript
import Script from 'next/script';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
          strategy="afterInteractive"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

---

## ESTIMATED TIMELINE

| Phase | Time | Tasks |
|-------|------|-------|
| **Setup** | 1-2 hrs | Repo + Next.js + Config |
| **Components** | 4-6 hrs | Header, Footer, Cards, etc. |
| **Pages** | 6-8 hrs | Home, About, Contact, Projects |
| **Content** | 3-4 hrs | Copy + Images + Data |
| **Polish** | 2-3 hrs | Styling + Responsive design |
| **Deploy** | 1 hr | GitHub Actions + Testing |
| **Total** | **17-24 hrs** | Full recreation |

---

## COMMON ISSUES & FIXES

**Issue:** Images not loading
```
Solution: Ensure images are in public/ directory
Example: /images/profile.jpg maps to public/images/profile.jpg
```

**Issue:** Build fails with "Image Optimization"
```
Solution: Set unoptimized: true in next.config.js (required for static export)
```

**Issue:** Links broken after deployment
```
Solution: Check basePath in next.config.js matches your deployment URL
```

**Issue:** Form not sending emails
```
Solution: Implement backend API route in src/app/api/contact/route.ts
(Requires Node.js server or serverless function)
```

---

## RESOURCES

- **Next.js Docs:** nextjs.org/docs
- **GitHub Pages:** docs.github.com/pages
- **Deployment:** vercel.com (alternative hosting with easier setup)
- **Images:** tinypng.com (optimize before uploading)
- **Icons:** heroicons.com or tablericons.com

---

*Ready for implementation with Fable or preferred design tools!*
