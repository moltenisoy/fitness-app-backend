# Deployment Guide - FitConnect Argentina

This document provides comprehensive deployment instructions for the FitConnect Argentina fitness directory platform.

## Architecture Overview

FitConnect is built as a single-page application (SPA) using:
- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 + shadcn/ui components
- **State Management**: React hooks + Spark KV persistence
- **Authentication**: JWT-like token system with 7-day expiration
- **Data Storage**: Spark KV (key-value store with automatic persistence)

## Prerequisites

- Node.js 18+ and npm
- Modern web browser with ES2020+ support
- Git for version control

## Local Development

### 1. Installation

```bash
# Clone the repository
git clone <repository-url>
cd spark-template

# Install dependencies
npm install
```

### 2. Running Locally

```bash
# Start development server
npm run dev

# Server will start at http://localhost:5173
```

### 3. Building for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

## Platform-Specific Deployment

### Vercel (Recommended)

**Advantages**: Zero-config, automatic HTTPS, global CDN, instant rollbacks

1. **Via Vercel CLI**:
```bash
npm install -g vercel
vercel login
vercel --prod
```

2. **Via GitHub Integration**:
   - Connect your repository to Vercel
   - Vercel auto-detects Vite configuration
   - Automatic deployments on git push

**Configuration** (vercel.json):
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Netlify

**Advantages**: Serverless functions, form handling, split testing

1. **Via Netlify CLI**:
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

2. **Configuration** (netlify.toml):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### AWS S3 + CloudFront

**Advantages**: Scalable, cost-effective, full AWS integration

1. **Build the application**:
```bash
npm run build
```

2. **Deploy to S3**:
```bash
# Install AWS CLI
# Configure credentials: aws configure

# Create S3 bucket
aws s3 mb s3://fitconnect-argentina

# Enable static website hosting
aws s3 website s3://fitconnect-argentina --index-document index.html --error-document index.html

# Upload build files
aws s3 sync dist/ s3://fitconnect-argentina --delete

# Set public read permissions
aws s3api put-bucket-policy --bucket fitconnect-argentina --policy file://bucket-policy.json
```

**bucket-policy.json**:
```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicReadGetObject",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::fitconnect-argentina/*"
  }]
}
```

3. **Configure CloudFront** (optional but recommended):
   - Create CloudFront distribution
   - Origin: S3 bucket endpoint
   - Default root object: index.html
   - Error pages: 404 → /index.html (for SPA routing)
   - Enable HTTPS with ACM certificate

### Heroku (with Static Buildpack)

**Configuration** (package.json):
```json
{
  "scripts": {
    "heroku-postbuild": "npm run build"
  }
}
```

**Deployment**:
```bash
# Install Heroku CLI
# Login: heroku login

# Create app
heroku create fitconnect-argentina

# Add static buildpack
heroku buildpacks:add heroku/nodejs
heroku buildpacks:add https://github.com/heroku/heroku-buildpack-static.git

# Deploy
git push heroku main
```

**static.json**:
```json
{
  "root": "dist",
  "clean_urls": true,
  "routes": {
    "/**": "index.html"
  },
  "headers": {
    "/**": {
      "Cache-Control": "public, max-age=31536000"
    },
    "/index.html": {
      "Cache-Control": "no-cache, no-store, must-revalidate"
    }
  }
}
```

## Environment Configuration

### Production Environment Variables

Create `.env.production`:
```bash
# No environment variables required for base deployment
# All configuration is client-side
```

### Security Considerations

1. **Content Security Policy** (add to index.html):
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline' fonts.googleapis.com; 
               font-src 'self' fonts.gstatic.com; 
               img-src 'self' data: https:;">
```

2. **HTTPS**: Always enforce HTTPS in production
3. **Rate Limiting**: Built-in client-side rate limiting (100 req/min)
4. **XSS Protection**: Content sanitization enabled

## Performance Optimization

### 1. Asset Optimization

Already configured in `vite.config.ts`:
- Code splitting
- Tree shaking
- Minification
- Asset hashing

### 2. Caching Strategy

```nginx
# Nginx example
location ~* \.(js|css|png|jpg|jpeg|gif|svg|woff|woff2)$ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}

location /index.html {
  add_header Cache-Control "no-cache, no-store, must-revalidate";
}
```

### 3. CDN Configuration

- Enable gzip/brotli compression
- Set appropriate cache headers
- Use HTTP/2 or HTTP/3
- Enable edge caching for assets

## Monitoring and Analytics

### Health Checks

The application includes built-in error boundaries. Monitor:
- Page load times
- JavaScript errors (use Sentry or similar)
- API response times (client-side timing)
- Real-time visitor metrics

### Recommended Tools

- **Error Tracking**: Sentry, Rollbar
- **Analytics**: Google Analytics, Plausible
- **Performance**: Lighthouse CI, WebPageTest
- **Uptime**: Uptime Robot, Pingdom

## Scaling Considerations

### Current Architecture Limitations

- **Client-side storage**: Spark KV is user-specific
- **No backend**: All logic runs in browser
- **Shared state**: Users see their own data only

### Scaling Beyond 10k Users

For true multi-user scalability:
1. Add backend API (Express, FastAPI, etc.)
2. Database migration (PostgreSQL, MongoDB)
3. Real-time features (WebSockets, Server-Sent Events)
4. CDN for media uploads
5. Search service (Elasticsearch, Algolia)
6. Caching layer (Redis)

## Rollback Procedures

### Vercel/Netlify

```bash
# List deployments
vercel ls
# or
netlify deploy:list

# Rollback to specific deployment
vercel rollback [deployment-url]
# or
netlify rollback
```

### Manual Deployment

Keep previous builds:
```bash
# Tag current production
git tag -a v1.0.0 -m "Production release"

# Rollback
git checkout v0.9.0
npm run build
# Re-deploy dist/
```

## Troubleshooting

### Common Issues

1. **Blank Page After Deploy**
   - Check browser console for errors
   - Verify base URL in vite.config.ts
   - Ensure SPA routing configured (404 → index.html)

2. **Assets Not Loading**
   - Check asset paths (should be relative)
   - Verify build output includes all assets
   - Check CORS headers for fonts/external resources

3. **State Not Persisting**
   - Spark KV uses IndexedDB - check browser support
   - Verify not in incognito mode
   - Check browser storage limits

4. **Authentication Issues**
   - Check token expiration (7 days)
   - Verify localStorage not disabled
   - Clear browser cache and retry

## Maintenance

### Regular Tasks

- **Weekly**: Review flagged content in admin dashboard
- **Monthly**: Check analytics for performance issues
- **Quarterly**: Update dependencies (`npm update`)
- **Yearly**: Review security dependencies (`npm audit`)

### Backup Strategy

User data is stored client-side. For centralized backup:
1. Export Spark KV data programmatically
2. Store backups in cloud storage
3. Document data schema for restoration

### Update Procedure

```bash
# 1. Update dependencies
npm update

# 2. Run tests (if configured)
npm test

# 3. Build and preview
npm run build
npm run preview

# 4. Deploy to staging
# Test thoroughly

# 5. Deploy to production
# Monitor for errors
```

## Support and Resources

- **Documentation**: See PRD.md for feature specifications
- **Security**: See SECURITY.md for security practices
- **API**: See API_USAGE.md for internal API documentation
- **Components**: See components.json for shadcn configuration

## License

See LICENSE file for licensing information.
