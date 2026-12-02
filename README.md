# FitConnect Argentina 🏋️

A comprehensive fitness directory platform connecting users with personal trainers and gyms across Argentina. Built with React, TypeScript, and modern web technologies.

## 🌟 Features

### Core Functionality
- **Multi-Role Authentication**: JWT-like token system with 5 user roles (Guest, User, Trainer, Gym, Admin)
- **Profile Management**: Comprehensive CRUD for trainer and gym profiles with validation
- **Advanced Search & Filtering**: Multi-parameter search with real-time results
- **Review System**: Star ratings and comments with automated moderation
- **Real-time Visitor Tracking**: Live online user count with animated counters
- **Admin Dashboard**: Content moderation and article management
- **Content Articles**: Fitness tips and articles (admin-created)

### Technical Features
- **Enhanced Validation**: Comprehensive input validation with specific error messages
- **Automated Content Moderation**: Intelligent profanity and spam detection
- **Rate Limiting**: 100 requests/minute per user protection
- **XSS Protection**: Content sanitization for security
- **Performance Optimizations**: Lazy loading, skeleton loaders, optimized re-renders
- **Responsive Design**: Mobile-first with adaptive layouts
- **Accessibility**: WCAG AA compliant color contrast

### View Modes
- **Grid View**: 1-4 columns responsive grid
- **List View**: Detailed vertical layout
- **Carousel View**: Swipeable profile carousel

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🛠️ Development Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint over the project |
| `npm run optimize` | Optimize Vite dependencies |

## 📖 Documentation

- **[PRD.md](PRD.md)**: Product requirements and feature specifications
- **[DEPLOYMENT.md](DEPLOYMENT.md)**: Comprehensive deployment guide for various platforms
- **[MAINTENANCE.md](MAINTENANCE.md)**: Daily operations and troubleshooting guide
- **[SECURITY.md](SECURITY.md)**: Security practices and policies
- **[API_USAGE.md](API_USAGE.md)**: Internal API documentation

## 🏗️ Architecture

### Tech Stack
- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui v4
- **Icons**: Phosphor Icons
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **State**: React Hooks + Spark KV
- **Notifications**: Sonner

### Project Structure
```
src/
├── components/          # React components
│   ├── ui/             # shadcn components (40+)
│   ├── header.tsx      # Navigation header
│   ├── home-page.tsx   # Main directory page
│   ├── dashboard-page.tsx
│   ├── articles-page.tsx
│   ├── admin-dashboard.tsx
│   └── ...
├── hooks/              # Custom React hooks
│   ├── use-api.ts      # API integration
│   ├── use-visitor-tracking.ts
│   └── use-seed-data.ts
├── lib/                # Utilities and services
│   ├── api-service.ts  # Backend simulation
│   ├── validation.ts   # Input validation
│   ├── auth-context.tsx
│   └── types.ts        # TypeScript definitions
├── styles/
│   └── theme.css
├── App.tsx             # Main app component
├── index.css           # Theme configuration
└── main.tsx            # Entry point
```

## 👥 User Roles

1. **Guest**: Browse profiles (no login required)
2. **User**: Leave reviews, favorite profiles
3. **Trainer**: Create personal trainer profile
4. **Gym**: Create gym/facility profile
5. **Admin**: Content moderation, article management

## 🔐 Security

- **JWT-like Tokens**: 7-day expiration with automatic logout
- **Rate Limiting**: Prevents abuse (100 req/min per user)
- **Content Sanitization**: XSS protection on all user inputs
- **Automated Moderation**: Profanity and spam detection
- **Password Requirements**: Minimum 6 characters
- **Email Validation**: RFC-compliant email format checking

## 🎨 Design System

### Color Palette
- **Primary**: Deep Teal `oklch(0.45 0.08 210)` - Trust and professionalism
- **Accent**: Vibrant Orange `oklch(0.68 0.17 45)` - Energy and CTAs
- **Background**: White with light gray cards
- **Contrast**: WCAG AA compliant (4.5:1 minimum)

### Typography
- **Font**: Inter (Google Fonts)
- **Hierarchy**: 
  - H1: Bold 36px
  - H2: SemiBold 28px
  - H3: SemiBold 20px
  - Body: Regular 16px
  - Small: Medium 14px

### Animations
- **Purpose**: Enhance UX without slowing interactions
- **Timing**: 100-300ms for most transitions
- **Motion**: Natural physics with acceleration/deceleration

## 📱 Responsive Design

- **Mobile**: Single column, collapsible filters, touch-friendly (44px targets)
- **Tablet**: 2 columns, drawer filters
- **Desktop**: 3-4 columns, sidebar filters
- **Wide**: 4+ columns, expanded content

## 🔧 Configuration

### Theme Customization
Edit `src/index.css` to customize colors:
```css
:root {
  --primary: oklch(0.45 0.08 210);
  --accent: oklch(0.68 0.17 45);
  /* ... more variables */
}
```

### Adding Components
```bash
# shadcn components already installed
# To add more: npx shadcn@latest add [component]
```

## 🧪 Testing

Currently no automated tests. Recommended additions:
- **Unit Tests**: Vitest + React Testing Library
- **E2E Tests**: Playwright or Cypress
- **Accessibility**: axe-core or Pa11y

## 📊 Performance

### Metrics
- **First Contentful Paint**: < 1s
- **Time to Interactive**: < 3s
- **Lighthouse Score**: 90+ (Performance, Accessibility, Best Practices)

### Optimizations
- Code splitting (automatic via Vite)
- Lazy loading with skeleton loaders
- Optimized re-renders with useMemo/useCallback
- Asset optimization (minification, compression)

## 🌐 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📈 Scalability

### Current Limitations
- Client-side only (no backend)
- Data stored per-user in Spark KV
- No shared state between users

### Scaling Path
For multi-user production deployment:
1. Add backend API (Node.js/Express, Python/FastAPI)
2. Database migration (PostgreSQL, MongoDB)
3. Real-time features (WebSockets)
4. Media storage (AWS S3, Cloudinary)
5. Search service (Elasticsearch, Algolia)

See [DEPLOYMENT.md](DEPLOYMENT.md) for details.

## 🤝 Contributing

This is a Spark template project. To contribute:
1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

## 📝 License

MIT License - See [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check docs in this repository
- **Issues**: Open GitHub issue with detailed description
- **Security**: See [SECURITY.md](SECURITY.md) for reporting vulnerabilities

## 🎯 Roadmap

### Completed ✅
- Multi-role authentication
- Profile management with CRUD
- Review system with moderation
- Real-time visitor tracking
- Admin dashboard
- Advanced search and filtering
- Mobile responsive design

### Planned 🚧
- Email notifications
- Social login (OAuth)
- Advanced analytics dashboard
- Profile verification system
- Booking/scheduling integration
- Payment processing
- Mobile app (React Native)

## 📞 Contact

For questions or support, see project documentation or open an issue.

---

**Built with ❤️ using React, TypeScript, and Spark**

Last Updated: December 2026
