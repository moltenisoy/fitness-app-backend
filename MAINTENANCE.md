# Maintenance Guide - FitConnect Argentina

This guide provides comprehensive instructions for maintaining and managing the FitConnect Argentina platform.

## Table of Contents

1. [Daily Operations](#daily-operations)
2. [Content Moderation](#content-moderation)
3. [User Management](#user-management)
4. [Performance Monitoring](#performance-monitoring)
5. [Security Maintenance](#security-maintenance)
6. [Troubleshooting](#troubleshooting)
7. [Feature Requests](#feature-requests)

## Daily Operations

### Admin Dashboard Access

1. **Login as Admin**:
   - Navigate to the site
   - Click "Ingresar" (Login)
   - Use admin credentials
   - Role must be set to "admin"

2. **Dashboard Overview**:
   - Click "Admin" in navigation
   - View key metrics:
     - Flagged reviews count
     - Pending articles count
     - Total reviews

### Real-time Monitoring

**Visitor Statistics**:
- Online users (green indicator in header)
- Total visitors count
- Updates automatically every 30 seconds
- Session cleanup on user exit

## Content Moderation

### Review Moderation Workflow

1. **Access Flagged Reviews**:
   - Navigate to Admin Dashboard
   - Click "Reseñas Reportadas" tab
   - View all flagged content

2. **Review Decision Process**:
   - Read review content carefully
   - Check context (profile, user, rating)
   - Assess if content violates policies

3. **Actions Available**:
   - **Approve**: Unflag and publish review
   - **Delete**: Permanently remove review

4. **Content Policies**:
   - No profanity or offensive language
   - No spam or promotional content
   - No personal attacks
   - No false/misleading information
   - No excessive links (2+ URLs flagged)

### Automated Moderation Triggers

Reviews are automatically flagged for:
- Profanity detection (Spanish and English)
- Excessive URLs (3+ links)
- Repeated characters (5+ times)
- Excessive capitals (>70% of text)
- Suspicious patterns

### Article Management

1. **Creating Articles** (Admin only):
   ```typescript
   // From ArticlesPage component
   - Click "Crear Artículo" button
   - Fill in: Title, Excerpt, Content
   - Choose: Draft or Published status
   - Submit
   ```

2. **Publishing Workflow**:
   - Create article as draft
   - Review content
   - Publish when ready
   - Articles appear immediately in public feed

3. **Editing/Deleting**:
   - Navigate to Admin → Articles tab
   - Find article in list
   - Click "Publicar" or "Eliminar"

## User Management

### User Roles

1. **Guest**: No login, view-only access
2. **User**: Standard user, can leave reviews
3. **Trainer**: Can create trainer profile
4. **Gym**: Can create gym profile
5. **Admin**: Full access including moderation

### Role Assignment

Currently set during registration. To change user roles:
- Manual database edit required
- Update `role` field in user record
- User must re-login to see changes

### Profile Management

**Trainer/Gym Profiles**:
- Users create their own profiles
- One profile per user (enforced)
- Owners can edit/delete own profiles
- Admins can view all profiles

**Profile Validation**:
- Name: Required, 2-100 characters
- Bio: Required, 20-1000 characters
- Services: At least one required
- Price Range: $0 - $1,000,000
- Contact Email: Valid email format
- Phone: 8+ digits
- Location: City, province, address required

## Performance Monitoring

### Key Metrics to Track

1. **User Engagement**:
   - Online users (real-time)
   - Total visitors
   - Review submission rate
   - Profile creation rate

2. **Content Health**:
   - Flagged content percentage
   - Average review rating
   - Profile completion rate
   - Active profiles count

3. **Performance**:
   - Page load times
   - Search response times
   - Error rates
   - Browser compatibility

### Browser Developer Tools

1. **Check Performance**:
   ```
   F12 → Performance tab
   Record page load
   Look for:
   - Load time < 3s
   - First Contentful Paint < 1s
   - Time to Interactive < 3s
   ```

2. **Check Console Errors**:
   ```
   F12 → Console tab
   No errors should appear
   Warnings are typically OK
   ```

3. **Check Network**:
   ```
   F12 → Network tab
   Assets should load from cache
   No 404 errors
   ```

### Storage Monitoring

Spark KV uses IndexedDB:
```
F12 → Application → IndexedDB
Check storage size
Typical limits: 50MB+ per origin
```

## Security Maintenance

### Regular Security Tasks

1. **Weekly**:
   - Review flagged content
   - Check for suspicious user activity
   - Monitor failed login attempts

2. **Monthly**:
   - Review rate limiting logs
   - Check for XSS attempt patterns
   - Audit admin actions

3. **Quarterly**:
   - Update dependencies: `npm update`
   - Run security audit: `npm audit`
   - Review authentication logs

### Security Best Practices

1. **Password Management**:
   - Admin passwords: 12+ characters
   - Change admin password quarterly
   - Never share admin credentials

2. **Content Sanitization**:
   - Automatic HTML/script tag removal
   - URL validation for external links
   - XSS protection enabled

3. **Rate Limiting**:
   - 100 requests per minute per user
   - Applies to: auth, reviews, profiles
   - Prevents abuse and DoS attempts

### Incident Response

If suspicious activity detected:

1. **Immediate Actions**:
   - Document the incident
   - Flag affected content
   - Review user account
   - Change admin password if compromised

2. **Investigation**:
   - Check browser console logs
   - Review recent changes
   - Identify attack vector
   - Assess damage

3. **Recovery**:
   - Remove malicious content
   - Ban user if necessary
   - Update security measures
   - Monitor for recurrence

## Troubleshooting

### Common Issues

#### 1. Users Can't Login

**Symptoms**: Login fails with error message

**Solutions**:
- Check credentials are correct
- Verify email format is valid
- Check password length (6+ chars)
- Clear browser cache/cookies
- Try incognito mode
- Check rate limiting (100 attempts/min)

#### 2. Profiles Not Appearing

**Symptoms**: Created profiles don't show in search

**Solutions**:
- Check profile type filter (All/Trainer/Gym)
- Verify search filters not too restrictive
- Check price range includes profile
- Ensure profile saved successfully
- Try refreshing page

#### 3. Reviews Not Showing

**Symptoms**: Submitted reviews don't appear

**Solutions**:
- Check if review was flagged (toast message)
- Flagged reviews need admin approval
- Verify user is logged in
- Check one review per profile limit
- Refresh profile detail page

#### 4. Real-time Counter Not Updating

**Symptoms**: Visitor count stays at 0 or doesn't change

**Solutions**:
- Wait 30 seconds for heartbeat
- Check browser console for errors
- Verify IndexedDB not disabled
- Try hard refresh (Ctrl+Shift+R)
- Check not in incognito mode

#### 5. Admin Dashboard Access Denied

**Symptoms**: "Acceso Restringido" message shown

**Solutions**:
- Verify logged in as admin role
- Check user.role === 'admin'
- Re-login to refresh session
- Verify token not expired (7 days)

### Debug Mode

Enable detailed logging:
```javascript
// Browser console
localStorage.setItem('debug', 'true')
// Reload page
// Check console for detailed logs
```

## Feature Requests

### Adding New Features

1. **Document Requirements**:
   - What problem does it solve?
   - Who is the user?
   - How should it work?
   - What are edge cases?

2. **Update PRD**:
   - Add feature to PRD.md
   - Include user flow
   - Define success criteria

3. **Implementation Checklist**:
   - [ ] Create component files
   - [ ] Add to API service if needed
   - [ ] Update types
   - [ ] Add validation
   - [ ] Test edge cases
   - [ ] Update documentation
   - [ ] Deploy to staging
   - [ ] User acceptance testing
   - [ ] Deploy to production

### Common Feature Requests

**Email Notifications**:
- Currently not supported (no backend)
- Would require: backend API, email service
- Consider: SendGrid, AWS SES, Postmark

**Social Login**:
- OAuth integration possible
- Requires: backend API for token exchange
- Consider: Auth0, Firebase Auth

**Advanced Search**:
- Current: Text, type, city, price, rating
- Possible additions: Tags, availability, certifications
- Update: SearchFilters type, API service

**Analytics Dashboard**:
- Current: Basic visitor count
- Possible: Charts, trends, user engagement
- Consider: Recharts library (already installed)

## Data Management

### Backing Up Data

Since data is client-side, backup strategies:

1. **Export Function** (add to admin dashboard):
```typescript
const exportData = () => {
  const data = {
    profiles: localStorage.getItem('profiles'),
    reviews: localStorage.getItem('reviews'),
    articles: localStorage.getItem('articles'),
    users: localStorage.getItem('users')
  }
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `fitconnect-backup-${Date.now()}.json`
  a.click()
}
```

2. **Import Function**:
```typescript
const importData = (file: File) => {
  const reader = new FileReader()
  reader.onload = (e) => {
    const data = JSON.parse(e.target?.result as string)
    Object.entries(data).forEach(([key, value]) => {
      if (value) localStorage.setItem(key, value)
    })
    window.location.reload()
  }
  reader.readAsText(file)
}
```

### Data Migration

If moving to backend database:

1. **Export current data** (see above)
2. **Set up database schema**
3. **Write migration script**
4. **Import to database**
5. **Update API calls**
6. **Test thoroughly**
7. **Deploy with rollback plan**

## Support Resources

### Internal Documentation

- **PRD.md**: Product requirements and features
- **DEPLOYMENT.md**: Deployment procedures
- **SECURITY.md**: Security practices
- **API_USAGE.md**: API documentation

### External Resources

- **React**: https://react.dev
- **TypeScript**: https://www.typescriptlang.org
- **Tailwind CSS**: https://tailwindcss.com
- **shadcn/ui**: https://ui.shadcn.com
- **Vite**: https://vitejs.dev

### Getting Help

1. Check documentation first
2. Search browser console for errors
3. Review recent changes
4. Test in incognito mode
5. Check with developer if issue persists

## Changelog

Maintain a changelog for tracking updates:

```markdown
## [1.1.0] - 2024-XX-XX
### Added
- Real-time visitor tracking with animations
- Admin dashboard for content moderation
- Enhanced validation system
- Automated content moderation

### Changed
- Improved error messages
- Enhanced mobile responsiveness

### Fixed
- Session tracking cleanup
- Price range validation

## [1.0.0] - 2024-XX-XX
### Initial Release
- User authentication system
- Profile management
- Review system
- Article publishing
```

---

**Last Updated**: [Current Date]
**Maintained By**: Platform Administrator
**Next Review**: [Date + 3 months]
