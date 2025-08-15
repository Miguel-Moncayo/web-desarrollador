# 🚀 DevPortfolio - Modern Developer Portfolio

A stunning, fully-responsive developer portfolio website built with Next.js 15, TypeScript, and Tailwind CSS. Features dynamic content loading, smooth animations, and a functional contact form.

## ✨ Features

### 🎨 Frontend Excellence
- **⚡ Next.js 15** with App Router for optimal performance
- **📘 TypeScript** for type-safe development
- **🎨 Tailwind CSS 4** for utility-first styling
- **🧩 shadcn/ui** components for consistent, accessible UI
- **🌈 Framer Motion** for smooth animations and interactions
- **📱 Fully Responsive** design with mobile-first approach

### 🔧 Functional Features
- **📧 Contact Form** with validation and API integration
- **🎯 Dynamic Portfolio** with filtering and category support
- **💬 Interactive Testimonials** with carousel and ratings
- **🛠️ Tech Stack** showcase with proficiency indicators
- **🎭 Smooth Scrolling** navigation with active states
- **🌙 Dark/Light Mode** support (via Next Themes)

### 🚀 Performance & SEO
- **⚡ Optimized Images** with Next.js Image component
- **🔍 SEO Friendly** with proper meta tags and semantic HTML
- **📊 Analytics Ready** structure for easy integration
- **🎯 Fast Loading** with optimized bundle and lazy loading

## 🛠️ Technology Stack

### Core Framework
- **Next.js 15** - React framework with App Router
- **TypeScript 5** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first CSS framework
- **shadcn/ui** - High-quality accessible components

### Animation & Interaction
- **Framer Motion** - Production-ready motion library
- **Lucide React** - Beautiful icon library
- **Next Themes** - Theme management

### Data & State
- **Zustand** - Lightweight state management
- **TanStack Query** - Server state management
- **Axios** - HTTP client for API calls

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **tsx** - TypeScript execution

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/devportfolio.git
cd devportfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000) to see the portfolio.

### Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Database operations (if using Prisma)
npm run db:push
npm run db:generate
npm run db:migrate
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── contact/       # Contact form API
│   │   ├── portfolio/     # Portfolio data API
│   │   ├── testimonials/  # Testimonials data API
│   │   └── health/        # Health check API
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Homepage
│   └── globals.css       # Global styles
├── components/            # React components
│   ├── Header.tsx        # Navigation header
│   ├── Hero.tsx          # Hero section
│   ├── Services.tsx      # Services section
│   ├── Portfolio.tsx     # Portfolio showcase
│   ├── TechStack.tsx     # Technology stack
│   ├── Testimonials.tsx  # Client testimonials
│   ├── ContactForm.tsx   # Contact form
│   ├── Footer.tsx        # Footer section
│   └── ui/               # shadcn/ui components
├── data/                 # Static data
│   ├── portfolio.json    # Portfolio projects data
│   └── testimonials.json # Client testimonials data
├── hooks/                # Custom React hooks
│   ├── use-mobile.tsx    # Mobile detection hook
│   └── use-toast.tsx     # Toast notifications hook
└── lib/                  # Utility functions
    ├── db.ts            # Database configuration
    ├── socket.ts        # Socket.io setup
    └── utils.ts         # Utility functions
```

## 🎨 Customization

### Personal Information
Update the following files to customize your portfolio:

1. **Personal Details**: Modify content in components like `Hero.tsx`, `Services.tsx`, and `Footer.tsx`
2. **Portfolio Projects**: Edit `src/data/portfolio.json` to showcase your projects
3. **Testimonials**: Update `src/data/testimonials.json` with client feedback
4. **Tech Stack**: Modify the `techStack` array in `TechStack.tsx`

### Styling & Branding
- **Colors**: Update Tailwind CSS configuration in `tailwind.config.ts`
- **Fonts**: Modify font imports in `src/app/globals.css`
- **Logo**: Replace `public/logo.svg` with your brand logo
- **Favicon**: Update `src/app/favicon.ico`

### Content Management
- **Portfolio Items**: Add/remove projects in `src/data/portfolio.json`
- **Testimonials**: Manage client feedback in `src/data/testimonials.json`
- **Services**: Update service offerings in `Services.tsx`
- **Contact Information**: Modify details in `ContactForm.tsx` and `Footer.tsx`

## 🚀 Deployment

### Vercel (Recommended)
1. **Push your code to GitHub**
2. **Connect to Vercel**:
   - Sign up at [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will automatically detect Next.js and configure deployment

### Netlify
1. **Build the project**:
```bash
npm run build
```

2. **Deploy to Netlify**:
   - Drag and drop the `.next` folder to Netlify
   - Or connect your GitHub repository to Netlify

### Render
1. **Create a Render account** at [render.com](https://render.com)
2. **Connect your GitHub repository**
3. **Configure build settings**:
   - Build Command: `npm run build`
   - Start Command: `npm start`
   - Node Version: 18+

### Docker Deployment
```bash
# Build Docker image
docker build -t devportfolio .

# Run container
docker run -p 3000:3000 devportfolio
```

## 🔧 Environment Variables

Create a `.env.local` file for environment-specific configuration:

```env
# Contact Form (Optional - for email notifications)
EMAIL_SERVICE_API_KEY=your_email_service_key
EMAIL_FROM_ADDRESS=noreply@yourdomain.com

# Analytics (Optional)
GOOGLE_ANALYTICS_ID=your_ga_id
VERCEL_ANALYTICS_ID=your_vercel_id

# Social Media Links
GITHUB_URL=https://github.com/yourusername
LINKEDIN_URL=https://linkedin.com/in/yourusername
TWITTER_URL=https://twitter.com/yourusername
```

## 📧 Contact Form Configuration

The contact form includes:
- **Client-side validation** with real-time feedback
- **Server-side validation** for security
- **Rate limiting** to prevent spam
- **Success/error handling** with user-friendly messages

To enable email notifications:
1. Configure your preferred email service (SendGrid, Mailgun, etc.)
2. Update the `/api/contact/route.ts` file
3. Add your API keys to environment variables

## 🎯 API Endpoints

### Portfolio API
```
GET /api/portfolio - Get all portfolio items
GET /api/portfolio?category=frontend - Filter by category
GET /api/portfolio?featured=true - Get featured projects only
```

### Testimonials API
```
GET /api/testimonials - Get all testimonials
GET /api/testimonials?project=ProjectName - Filter by project
GET /api/testimonials?rating=5 - Filter by minimum rating
```

### Contact Form API
```
POST /api/contact - Submit contact form
GET /api/contact - Get contact submissions (admin only)
```

## 🎨 Animation Details

The portfolio features smooth animations powered by Framer Motion:
- **Page transitions** with staggered animations
- **Hover effects** on interactive elements
- **Scroll-triggered animations** for sections
- **Loading states** with skeleton screens
- **Micro-interactions** for better UX

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:
- **Mobile** (320px+)
- **Tablet** (768px+)
- **Desktop** (1024px+)
- **Large Desktop** (1440px+)

## 🔍 SEO Optimization

- **Semantic HTML5** structure
- **Meta tags** for social sharing
- **Open Graph** tags for better social media previews
- **Structured data** for better search engine understanding
- **Optimized images** with proper alt text
- **Fast loading** with code splitting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js** team for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **shadcn/ui** for the beautiful component library
- **Framer Motion** for the smooth animations
- **Unsplash** for the beautiful placeholder images

## 🚀 Show Your Support

If you find this project helpful, please consider:
- ⭐ Starring the repository
- 🐛 Reporting issues
- 💡 Suggesting improvements
- 📢 Sharing with others

---

Built with ❤️ for the developer community. Ready to showcase your amazing work! 🚀
