# Snatcho Labs - Your Startup's Tech Team

A modern, responsive React website for Snatcho Labs - a founder-led tech execution studio helping startups build, design, and scale technology without hiring.

Built with **React 18** and **Vite** for fast development and optimal performance.

## 🎨 Features

- **Modern Design**: Clean, professional UI with a dark theme and vibrant green accents
- **React Components**: Reusable, modular component architecture
- **Responsive Layout**: Fully responsive design that works on desktop, tablet, and mobile
- **Navigation**: Sticky navigation bar with smooth scrolling
- **Hero Section**: Eye-catching hero with compelling call-to-action buttons
- **Interactive Elements**: Smooth animations and hover effects
- **Vite**: Ultra-fast build tool with instant HMR (Hot Module Replacement)

## 📁 Project Structure

```
Snatcho-Labs/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Navigation component
│   │   ├── Navbar.css           # Navbar styles
│   │   ├── Hero.jsx             # Hero section component
│   │   └── Hero.css             # Hero styles
│   ├── App.jsx                  # Main app component
│   ├── App.css                  # Global app styles
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global CSS
├── public/
│   └── index.html               # HTML template
├── package.json                 # Dependencies and scripts
├── vite.config.js               # Vite configuration
├── README.md                    # This file
└── .gitignore                   # Git ignore rules
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn installed

### Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Start development server:**

```bash
npm run dev
```

The site will automatically open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Design System

### Colors

- **Primary Green**: `#00D99F` (Brand accent)
- **Dark Background**: `#0a1f1f` (Main background)
- **Text Light**: `#e0e0e0` (Primary text)
- **Text Muted**: `#a0a0a0` (Secondary text)
- **White**: `#ffffff` (CTA buttons)

### Typography

- **Font Family**: System fonts (SF Pro Display, Segoe UI, Roboto, etc.)
- **Font Sizes**: Responsive scaling for all devices
- **Line Height**: 1.2 - 1.6 for optimal readability

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

## 🏗️ Adding New Components

### Example: Create a new component

1. Create `src/components/YourComponent.jsx`:

```jsx
import React from "react";
import "./YourComponent.css";

const YourComponent = () => {
  return <section className="your-component">{/* Your content */}</section>;
};

export default YourComponent;
```

2. Create `src/components/YourComponent.css` with your styles

3. Import and use in `App.jsx`:

```jsx
import YourComponent from "./components/YourComponent";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <YourComponent />
    </div>
  );
}
```

## 🔧 Customization

### Modify Colors

Edit the CSS variables in `src/index.css` or component CSS files:

```css
:root {
  --primary-green: #00d99f;
  --dark-bg: #0a1f1f;
  /* ... more colors */
}
```

### Update Content

Edit components in `src/components/`:

- `Navbar.jsx` - Navigation links and header
- `Hero.jsx` - Main hero section content

### Add More Sections

Create new components in `src/components/` and import them in `App.jsx`

## 📦 Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Create production build
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint (if configured)

## 🔄 Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Drag and drop the dist/ folder to Netlify
```

### Deploy to GitHub Pages

Update `vite.config.js`:

```js
export default defineConfig({
  base: "/repository-name/",
  // ... rest of config
});
```

Then build and deploy the `dist/` folder.

## 📚 Tech Stack

- **React 18** - UI library
- **Vite 5** - Build tool and dev server
- **CSS3** - Styling with CSS variables and animations

## 🎯 Components

- **Navbar**: Sticky header with navigation and CTA button
- **Hero**: Main section with badge, heading, description, and dual CTAs

## 📧 Contact & CTA Integration

The buttons have click handlers in their components. To integrate with services:

1. **Booking System**: Update `handlePrimaryClick` in `Hero.jsx`
2. **Founder Plans**: Update `handleSecondaryClick` in `Hero.jsx`
3. **Navigation CTA**: Update CTA button in `Navbar.jsx`

## 📝 Notes

- Zero external dependencies (except React and Vite)
- Fully responsive mobile-first approach
- Optimized for fast loading and performance
- CSS-in-JS ready (can migrate to styled-components if needed)
- SEO-friendly HTML structure

## 📄 License

All rights reserved. © 2026 Snatcho Labs

## 🤝 Contributing

This is a private project. For changes, please contact the team.
