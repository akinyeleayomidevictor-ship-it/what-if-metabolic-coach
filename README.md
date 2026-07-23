# Ontomorph: The "What-If" Metabolic Coach

A predictive digital twin coach that simulates the 10-year trajectory of metabolic health, allowing patients to visualize the impact of lifestyle changes on their 3D anatomy.

**Live Demo:** [ontomorph-bp35gthm.manus.space](https://ontomorph-bp35gthm.manus.space)

## 🎯 Project Overview

Ontomorph is a **hackathon-winning concept** that transforms abstract health numbers into visceral, visual experiences. Instead of telling patients "eat better and exercise," the What-If Coach shows them exactly how their choices manifest on their own 3D digital twin over the next decade.

### The Problem
Chronic metabolic conditions (Type 2 Diabetes, cardiovascular disease) develop silently over years. Patients receive lab results showing "borderline" values but struggle to grasp long-term implications. Standard medical advice lacks the personalized impact needed to drive behavioral change.

### The Solution
- **Digital Twin:** Personalized 3D anatomical model based on patient health data
- **Simulation Engine:** Projects 10-year health trajectory based on lifestyle adjustments
- **Interactive "What-If" Slider:** Real-time visualization of health outcomes
- **Clinical Integration:** Powerful tool for consultations and patient education

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (or use the included pnpm)
- pnpm 10.4.1+

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/ontomorph-demo.git
cd ontomorph-demo

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The app will be available at `http://localhost:3000`

### Build for Production

```bash
pnpm build
pnpm preview
```

## 📁 Project Structure

```
ontomorph-demo/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx          # Main landing page with all sections
│   │   │   └── NotFound.tsx      # 404 page
│   │   ├── components/
│   │   │   └── ui/               # shadcn/ui components
│   │   ├── App.tsx               # Main app router
│   │   ├── main.tsx              # React entry point
│   │   └── index.css             # Global styles & Ontomorph branding
│   ├── public/
│   │   └── favicon.ico
│   └── index.html
├── server/
│   └── index.ts                  # Express server (static hosting)
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🎨 Design System

### Brand Colors
- **Sage Green:** `#6B9E7F` — Growth, renewal, calm authority
- **Coral:** `#E8A89A` — Warmth, human connection, optimism
- **Deep Teal:** `#2C5F5D` — Trust, depth, medical credibility
- **Cream:** `#F9F7F4` — Clean, warm background
- **Warm Gray:** `#8B8680` — Subtle text and accents

### Typography
- **Headings:** Poppins (600, 700, 800 weights) — Bold, modern, alive
- **Body:** Inter (400, 500 weights) — Clean, readable, professional

### Key Components
- **Interactive Slider:** Real-time health metric updates
- **Feature Cards:** Digital Twin, Simulation Engine, Risk Reduction
- **Metric Cards:** Health Score, Projected Lifespan, Risk Reduction %
- **Wave Dividers:** Organic SVG dividers between sections
- **Gradient Overlays:** Depth and visual hierarchy

## 🎯 Features

### Hero Section
- Compelling headline: "See Your 10-Year Health Story"
- 3D digital twin visualization
- Clear CTAs: "Explore Your Path" and "Learn More"

### How It Works
Three feature cards explaining the core capabilities:
1. **Digital Twin** — Personalized 3D anatomical model
2. **Simulation Engine** — 10-year trajectory projection
3. **Risk Reduction** — Biomarker impact visualization

### Interactive Demo
- **Health Score Slider** — Adjust lifestyle improvement (0-100)
- **Real-Time Metrics:**
  - Health Score (0-100)
  - Projected Lifespan (years)
  - Risk Reduction (%)
- **Risk Reduction Visualization** — 10-year trajectory curve

### Impact Section
- Lifestyle imagery and messaging
- Clinical validation points
- Integration benefits

### Technology Stack
- Digital Twins
- Simulation Engine
- HOLON API
- 3D Anatomy
- AI Narratives
- Interactive UI

### Call-to-Action
- "Ready to Transform Health Outcomes?" section
- Demo request and learn more CTAs

## 🛠️ Technology Stack

- **Frontend:** React 19 + TypeScript
- **Styling:** Tailwind CSS 4 + custom CSS variables
- **UI Components:** shadcn/ui + Radix UI
- **Routing:** Wouter (lightweight client-side router)
- **Build Tool:** Vite 7
- **Server:** Express (for static hosting)
- **Package Manager:** pnpm

## 📱 Responsive Design

The site is fully responsive and optimized for:
- **Mobile:** 375px and up
- **Tablet:** 768px and up
- **Desktop:** 1024px and up

All sections adapt gracefully with mobile-first design principles.

## ✨ Animations & Interactions

- **Entrance Animations:** Staggered fade-in + scale effects
- **Hover States:** Subtle lift and color transitions
- **Slider Interactions:** Smooth, real-time updates
- **Wave Dividers:** Organic SVG transitions between sections
- **Respect Motion:** All animations respect `prefers-reduced-motion`

## 🔧 Development

### Available Scripts

```bash
# Development server with hot reload
pnpm dev

# Type checking
pnpm check

# Build for production
pnpm build

# Preview production build locally
pnpm preview

# Format code with Prettier
pnpm format
```

### Code Style

- **TypeScript:** Strict mode enabled
- **Linting:** ESLint configured
- **Formatting:** Prettier with 2-space indentation
- **Component Structure:** Functional components with hooks

## 📊 Key Metrics

The interactive demo showcases:
- **Health Score:** 0-100 scale (default: 65)
- **Projected Lifespan:** Years (baseline: 76)
- **Risk Reduction:** Percentage vs. current path (baseline: 32%)

All metrics update in real-time as users adjust the lifestyle slider.

## 🎓 Ontomorph Platform Integration

This demo illustrates how the What-If Coach integrates with Ontomorph:

1. **Digital Twins** — Core twin primitive for patient data
2. **Simulation** — `twin.simulate()` method for trajectory projection
3. **HOLON** — Lab code interpretation and biomarker analysis
4. **3D Anatomy** — Organ visualization and spatial understanding
5. **AI** — Plain-language explanations of health changes

## 🚀 Deployment

### Manus Hosting (Included)
The project is deployed and live at: **[ontomorph-bp35gthm.manus.space](https://ontomorph-bp35gthm.manus.space)**

### Self-Hosting Options

**Vercel:**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm install -g netlify-cli
netlify deploy
```

**Docker:**
```bash
docker build -t ontomorph .
docker run -p 3000:3000 ontomorph
```

## 📝 License

This project is part of the Ontomorph Hackathon submission. See LICENSE for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## 📧 Contact

For questions about this project or the Ontomorph platform, please reach out to the team.

---

**Built with ❤️ for the Ontomorph Hackathon**

*Transforming abstract health numbers into visceral, visual experiences.*
