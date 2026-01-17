# Developer Portfolio - Next.js + GSAP + TypeScript

A modern, animated developer portfolio built with Next.js 14, TypeScript, Tailwind CSS, and GSAP animations.

## 🚀 Features

### Core Sections
- **Hero Section**: Mind-blowing particle animation with interactive mouse effects
- **Projects**: Filterable project showcase with hover animations
- **Skills**: Animated skill bars with proficiency levels
- **Contact**: Fully validated contact form with success animations
- **CV Download**: One-click resume download

### 🎮 Easter Eggs & Hidden Features
1. **Konami Code** (↑ ↑ ↓ ↓ ← → ← → B A): Triggers special animation effects
2. **Console Messages**: Fun messages and hints in the browser console
3. **Secret Click Zone**: Click the top-right corner 5 times quickly
4. **Keyboard Shortcuts**:
   - `Shift + D`: Toggle Developer Mode (debug info)
   - `Shift + T`: Toggle theme
   - `Ctrl/Cmd + K`: Show keyboard shortcuts help
5. **Developer Mode**: Shows real-time debug information

### 🎨 Animations
- GSAP-powered scroll animations
- Interactive particle system in hero
- Smooth scroll triggers
- Stagger animations
- Magnetic hover effects
- Floating elements
- Typewriter effects

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: GSAP with ScrollTrigger
- **Form Validation**: React Hook Form + Zod
- **Icons**: Lucide React

## 📦 Installation

```bash
npm install
```

## 🏃 Running Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Customization

### Update Personal Information

Edit `/lib/constants.ts`:

```typescript
export const SITE_CONFIG = {
  name: "Your Name",
  title: "Your Title",
  description: "Your Description",
  email: "your.email@example.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  twitter: "https://twitter.com/yourusername",
};
```

### Add Projects

Add your projects to the `PROJECTS` array in `/lib/constants.ts`:

```typescript
{
  id: 1,
  title: "Project Name",
  description: "Project description",
  image: "/images/project.jpg",
  tags: ["React", "Node.js"],
  liveUrl: "https://example.com",
  githubUrl: "https://github.com/user/repo",
  category: "Full Stack",
}
```

### Update Skills

Modify the `SKILLS` object in `/lib/constants.ts` with your skill levels (0-100).

### Replace CV

Place your PDF resume in `/public/cv/resume.pdf`

### Add Project Images

Add project screenshots to `/public/images/` named `project1.jpg`, `project2.jpg`, etc.

## 🎯 Easter Eggs Guide

### For Users:
- Open the browser console to see hidden messages
- Try the Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A
- Click the top-right corner of the screen 5 times quickly
- Press `Shift + D` to see developer debug info
- Press `Ctrl/Cmd + K` to see all keyboard shortcuts

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Build for Production

```bash
npm run build
npm start
```

## 📱 Mobile Responsive

All sections are fully responsive and optimized for:
- Desktop (1920px+)
- Laptop (1024px - 1920px)
- Tablet (768px - 1024px)
- Mobile (320px - 768px)

## ⚡ Performance

- Optimized GSAP animations with GPU acceleration
- Lazy loading for components
- Image optimization with Next.js Image component
- Code splitting
- Smooth 60fps animations

## 🎨 Color Scheme

- Primary: Purple (#a855f7, #9333ea)
- Secondary: Pink (#ec4899)
- Accent: Blue (#60a5fa)
- Background: Black (#000000) to Dark Gray (#111827)

## 📄 License

MIT License - feel free to use this for your own portfolio!

## 🤝 Contributing

Feel free to submit issues or pull requests for improvements.

## 📧 Contact

For questions or feedback, reach out via the contact form or email.

---

Built with ❤️ using Next.js, GSAP, and TypeScript
