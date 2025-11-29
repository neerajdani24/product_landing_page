# FlowMate Landing Page

A modern, responsive landing page built with Next.js 16, React 19, TypeScript, and Tailwind CSS. This project showcases an AI-powered productivity application with beautiful animations, dark mode support, and a comprehensive component library.

## 🌟 Features

- **Modern Tech Stack**: Built with Next.js 16, React 19, and TypeScript
- **Responsive Design**: Fully responsive layout that works seamlessly across all devices
- **Dark Mode Support**: Theme switching powered by `next-themes`
- **Rich UI Components**: Extensive component library using Radix UI primitives
- **Animations**: Smooth transitions and hover effects using Tailwind CSS animations
- **Accessibility**: ARIA-compliant components with keyboard navigation support
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Analytics Ready**: Integrated with Vercel Analytics

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Available Scripts](#-available-scripts)
- [Components](#-components)
- [Styling](#-styling)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## 🛠️ Tech Stack

### Core Technologies
- **Next.js 16.0.3** - React framework with App Router
- **React 19.2.0** - UI library
- **TypeScript 5** - Type-safe JavaScript
- **Tailwind CSS 4.1.9** - Utility-first CSS framework

### UI Component Libraries
- **Radix UI** - Comprehensive set of accessible UI primitives
  - Accordion, Alert Dialog, Avatar, Checkbox, Dialog
  - Dropdown Menu, Navigation Menu, Popover, Select
  - Slider, Switch, Tabs, Toast, Tooltip, and more
- **Lucide React** - Beautiful icon library
- **Embla Carousel** - Smooth carousel component
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **Recharts** - Charting library for analytics
- **Sonner** - Toast notifications

### Styling & Animation
- **Tailwind CSS 4** - Modern utility-first CSS
- **tailwindcss-animate** - Animation utilities
- **class-variance-authority** - Component variant management
- **clsx & tailwind-merge** - Conditional class merging

### Development Tools
- **PostCSS** - CSS processing
- **ESLint** - Code linting
- **Autoprefixer** - CSS vendor prefixing

## 📁 Project Structure

```
next-js-landing-page/
├── app/                      # Next.js App Router directory
│   ├── globals.css          # Global styles and Tailwind directives
│   ├── layout.tsx           # Root layout with theme provider
│   ├── page.tsx             # Home page with all sections
│   └── signin/              # Sign-in page route
│       └── page.tsx
├── components/              # React components
│   ├── ui/                  # Shadcn UI components (57 components)
│   │   ├── accordion.tsx
│   │   ├── alert-dialog.tsx
│   │   ├── avatar.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── select.tsx
│   │   ├── separator.tsx
│   │   ├── tabs.tsx
│   │   ├── toast.tsx
│   │   └── ... (and more)
│   ├── about.tsx            # About section component
│   ├── features.tsx         # Features showcase section
│   ├── footer.tsx           # Footer with links and social media
│   ├── hero.tsx             # Hero section with CTA
│   ├── navbar.tsx           # Navigation bar with theme toggle
│   ├── pricing.tsx          # Pricing plans section
│   ├── testimonials.tsx     # Customer testimonials
│   └── theme-provider.tsx   # Theme context provider
├── hooks/                   # Custom React hooks
│   └── use-mobile.tsx       # Mobile detection hook
├── lib/                     # Utility functions
│   └── utils.ts             # Helper utilities
├── public/                  # Static assets
│   ├── icon.svg             # App icon
│   ├── placeholder-*.jpg    # Placeholder images
│   └── professional-*.png   # Professional photos for testimonials
├── styles/                  # Additional styles
│   └── globals.css          # Additional global styles
├── components.json          # Shadcn UI configuration
├── next.config.mjs          # Next.js configuration
├── package.json             # Project dependencies
├── postcss.config.mjs       # PostCSS configuration
├── tailwind.config.ts       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or later
- **pnpm** (recommended) or npm/yarn
- A code editor (VS Code recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd next-js-landing-page
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Environment Setup

This project doesn't require any environment variables for basic functionality. However, if you're deploying to Vercel, analytics will be automatically enabled.

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Starts the development server on http://localhost:3000 |
| `pnpm build` | Creates an optimized production build |
| `pnpm start` | Runs the production server (requires build first) |
| `pnpm lint` | Runs ESLint to check code quality |

## 🧩 Components

### Page Sections

#### **Navbar** (`components/navbar.tsx`)
- Responsive navigation with mobile menu
- Theme toggle (light/dark mode)
- Smooth scroll navigation to sections
- Call-to-action buttons

#### **Hero** (`components/hero.tsx`)
- Eye-catching headline with gradient text
- Primary and secondary CTAs
- Trust indicators (free trial, no credit card, cancel anytime)
- Background grid pattern with glow effects

#### **Features** (`components/features.tsx`)
- 6 key features in a responsive grid
- Icons from Lucide React
- Hover animations and glow effects
- Features include:
  - Smart Task Prioritization (AI-powered)
  - Intelligent Scheduling
  - Automated Workflows
  - Productivity Analytics
  - Time Tracking
  - Enterprise Security

#### **Testimonials** (`components/testimonials.tsx`)
- Customer testimonials with photos
- Star ratings
- Job titles and company names
- Responsive card layout with hover effects

#### **Pricing** (`components/pricing.tsx`)
- Three pricing tiers (Starter, Professional, Enterprise)
- Feature comparison
- Highlighted popular plan
- CTA buttons for each tier

#### **About** (`components/about.tsx`)
- Company story and mission
- Statistics and achievements
- Team showcase

#### **Footer** (`components/footer.tsx`)
- Multi-column layout with links
- Social media icons
- Newsletter signup
- Copyright information

### UI Components

The project includes 57+ reusable UI components from Shadcn UI, all built on top of Radix UI primitives:

- **Form Elements**: Button, Input, Checkbox, Radio Group, Select, Slider, Switch, Textarea
- **Navigation**: Navigation Menu, Menubar, Tabs, Breadcrumb
- **Overlays**: Dialog, Alert Dialog, Drawer, Popover, Tooltip, Hover Card
- **Feedback**: Toast, Alert, Progress
- **Data Display**: Card, Avatar, Badge, Separator, Skeleton, Table
- **Layout**: Accordion, Collapsible, Resizable, Scroll Area, Sheet
- **And many more...**

All components are:
- Fully typed with TypeScript
- Accessible (ARIA compliant)
- Customizable via Tailwind CSS
- Theme-aware (support dark mode)

## 🎨 Styling

### Tailwind CSS Configuration

The project uses Tailwind CSS 4 with custom configuration for:
- **Color Scheme**: CSS variables for easy theming
- **Animations**: Custom keyframes and animations
- **Typography**: Custom font sizes and line heights
- **Spacing**: Extended spacing scale
- **Shadows**: Custom shadow utilities

### Theme System

Dark mode is implemented using:
- `next-themes` for theme management
- CSS variables for color tokens
- Automatic system preference detection
- Manual toggle in navbar

Color variables are defined in `app/globals.css`:
```css
:root {
  --background: ...;
  --foreground: ...;
  --primary: ...;
  --accent: ...;
  /* and more */
}

.dark {
  /* Dark mode overrides */
}
```

### Animation & Effects

The landing page features:
- **Hover Effects**: Scale, translate, and shadow transitions
- **Glow Effects**: Colored shadows on hover
- **Smooth Transitions**: All animations use `transition-all duration-300`
- **Background Patterns**: Grid patterns with gradients
- **Micro-interactions**: Button hovers, icon rotations

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your repository
   - Click "Deploy"

3. **Automatic Deployments**
   - Every push to `main` triggers a new deployment
   - Preview deployments for pull requests

### Deploy to Other Platforms

The project can be deployed to any platform that supports Next.js:

- **Netlify**: Use the Next.js plugin
- **AWS Amplify**: Follow Next.js deployment guide
- **Railway**: One-click deployment
- **Digital Ocean App Platform**: Deploy from GitHub

### Build Configuration

The `next.config.mjs` includes:
```javascript
{
  typescript: {
    ignoreBuildErrors: true, // For faster builds
  },
  images: {
    unoptimized: true, // For static export compatibility
  },
}
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Code Style

- Use TypeScript for all new files
- Follow the existing component structure
- Use Tailwind CSS for styling
- Add proper JSDoc comments for complex functions
- Ensure accessibility standards are met

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) - Accessible component primitives
- [Shadcn UI](https://ui.shadcn.com/) - Re-usable components
- [Lucide Icons](https://lucide.dev/) - Beautiful icon library
- [Vercel](https://vercel.com/) - Deployment platform

## 📞 Support

For support, questions, or feedback:
- Open an issue on GitHub
- Contact the maintainers
- Join our community discussions

---

**Built with ❤️ using Next.js and Tailwind CSS**
