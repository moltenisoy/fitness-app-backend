# Planning Guide

A comprehensive fitness directory platform connecting users with trainers and gyms in Argentina, featuring JWT-like authentication, complete API service layer, profile management, reviews with automated content moderation, real-time visitor tracking with live updates, admin dashboard for content management, enhanced validation, performance optimizations, and content articles.

**Experience Qualities**: 
1. **Professional** - Clean, trustworthy interface that inspires confidence in fitness professionals and facilities, with polished error handling and validation feedback
2. **Accessible** - Easy navigation for all user types from casual browsers to gym owners managing their presence, with responsive mobile design
3. **Engaging** - Interactive features like real-time visitor stats with animated counters, reviews with instant feedback, and smooth transitions that keep users coming back

**Complexity Level**: Complex Application (advanced functionality, accounts)
  - Multi-role authentication system with JWT-like tokens, comprehensive CRUD operations with enhanced validation, advanced search/filtering, real-time visitor tracking with animated counters, rate limiting, automated content moderation with profanity detection, admin dashboard for moderation, lazy loading optimizations, and comprehensive error handling require sophisticated state management and user flows.

## Essential Features

### JWT-like Authentication System
- **Functionality**: Secure authentication with token-based sessions, automatic token expiration (7 days), and token verification
- **Purpose**: Provide secure, stateless authentication that protects user data and sessions
- **Trigger**: Login/Register in auth dialog
- **Progression**: Enter credentials → API validates → Generate JWT-like token → Store token → Verify on each request → Auto-logout on expiration
- **Success criteria**: Tokens generated correctly, sessions persist across refreshes, tokens expire after 7 days, invalid tokens rejected

### API Service Layer with Rate Limiting
- **Functionality**: Complete backend simulation with rate limiting (100 req/min), input validation, error handling, and response formatting
- **Purpose**: Protect against abuse, ensure data integrity, provide consistent API responses
- **Trigger**: Any CRUD operation or data request
- **Progression**: Request received → Check rate limit → Validate input → Process request → Return structured response
- **Success criteria**: Rate limits enforced, malformed requests rejected, consistent error messages, successful operations confirmed

### User Authentication & Roles
- **Functionality**: Five-tier user system (Guest, User, Trainer, Gym, Admin) with role-based permissions
- **Purpose**: Control access levels and enable role-specific features with proper authorization
- **Trigger**: Login/Register buttons in header
- **Progression**: Click auth button → Form appears → Enter credentials → Validation → Role selection (new users) → Dashboard access
- **Success criteria**: Users can register, login, and access role-appropriate features; sessions persist; unauthorized actions blocked

### Trainer/Gym Profile Management with Validation
- **Functionality**: Complete CRUD operations for professional profiles with server-side validation (bio, services, pricing, location, contact info)
- **Purpose**: Allow fitness professionals to showcase their offerings with data integrity guarantees
- **Trigger**: "Create Profile" button (trainers/gyms) or "Edit Profile" (existing profiles)
- **Progression**: Dashboard → Manage Profile → Fill/edit form fields → API validates → Save → Profile appears in directory
- **Success criteria**: Trainers can create, view, edit, delete profiles; invalid data rejected; ownership verified; data persists correctly

### Review & Rating System with Moderation
- **Functionality**: Users can rate (1-5 stars) and comment on profiles with automatic content moderation and spam detection
- **Purpose**: Build trust through social proof while preventing abuse and inappropriate content
- **Trigger**: "Leave Review" button on profile pages (logged-in users only)
- **Progression**: View profile → Click review button → Rate stars → Write comment → Content check → Submit → Moderation flag if needed → Appears on profile
- **Success criteria**: Reviews save to profiles, inappropriate content flagged, users limited to one review per profile, spam prevented, average ratings calculated

### Advanced Search & Filtering with Sorting
- **Functionality**: Multi-parameter search with filters (location, price range, rating, service type) and sorting (name, date, rating)
- **Purpose**: Help users quickly find fitness professionals matching their exact needs
- **Trigger**: Search bar input or filter selection
- **Progression**: Enter search terms/select filters → API processes query → Results sorted → Display updates → Click result → View detailed profile
- **Success criteria**: Search returns accurate results; filters combine logically; sorting works correctly; performance optimized

### Real-time Visitor Tracking with Animated Counters
- **Functionality**: Display online user count and total visitor statistics with session tracking, animated number transitions, and pulsing indicators for activity
- **Purpose**: Create sense of active community, platform credibility, and visual engagement through motion
- **Trigger**: Automatic on app load, heartbeat updates every 30 seconds, session cleanup on page unload
- **Progression**: User visits app → Generate unique session ID → Count increments with animation → Display updates with pulse effect → Heartbeat maintains session → User leaves → Count decrements smoothly
- **Success criteria**: Counts update accurately with smooth animations, persist across sessions, auto-cleanup inactive sessions, display prominently in header with visual feedback

### Admin Dashboard for Content Moderation
- **Functionality**: Comprehensive admin panel for reviewing flagged content, managing articles, moderating reviews, with stats overview and batch actions
- **Purpose**: Maintain platform quality, prevent abuse, manage content lifecycle efficiently
- **Trigger**: Admin navigation link (visible only to admin role)
- **Progression**: Admin logs in → Access dashboard → View stats cards → Switch tabs (reviews/articles) → Review flagged content → Approve/delete actions → Instant feedback
- **Success criteria**: Only admins can access, flagged reviews visible with context, article publishing workflow clear, actions persist immediately, toast confirmations

### Enhanced Validation System
- **Functionality**: Comprehensive input validation for emails, passwords, names, bios, prices, phone numbers, ratings, comments with specific error messages
- **Purpose**: Ensure data integrity, provide clear user feedback, prevent invalid submissions, improve UX
- **Trigger**: Form submission, real-time input validation
- **Progression**: User inputs data → Validation checks on blur/submit → Specific error messages display → User corrects → Success feedback
- **Success criteria**: All inputs validated with contextual errors, price ranges enforced ($0-$1M), email format checked, password strength validated, phone format verified

### Automated Content Moderation
- **Functionality**: Intelligent content filtering detecting profanity, spam patterns, excessive links, suspicious text patterns, excessive caps
- **Purpose**: Protect platform from abuse, reduce manual moderation, flag inappropriate content automatically
- **Trigger**: Review submission, comment posting
- **Progression**: User submits content → System scans for patterns → Flags inappropriate content → Routes to moderation queue → Admin reviews
- **Success criteria**: Profanity detected accurately, spam patterns identified, flagged content hidden from public, false positives minimized

### Performance Optimizations
- **Functionality**: Lazy loading indicators, skeleton loaders for profiles, optimized re-renders with useMemo, debounced search inputs
- **Purpose**: Improve perceived performance, reduce layout shift, smooth user experience
- **Trigger**: Page load, search operations, content loading
- **Progression**: Page loads → Skeletons display → Content streams in → Smooth transitions → No janky updates
- **Success criteria**: Skeleton loaders match final layout, smooth transitions, no flash of unstyled content, responsive search

### Content Articles System (Admin-only)
- **Functionality**: Admin-created fitness articles/tips with rich content for user engagement
- **Purpose**: Provide value beyond directory, increase return visits, establish authority
- **Trigger**: "Articles" navigation link
- **Progression**: Click Articles → Browse list → Select article → Read full content → Return to directory
- **Success criteria**: Articles display properly, admin-only creation enforced, published/draft states managed

## Edge Case Handling

- **Duplicate Profiles**: API prevents trainers from creating multiple profiles with unique user ID validation
- **Invalid Reviews**: API blocks empty, too short, or spam reviews; users limited to one review per profile; own reviews editable/deletable only
- **Search No Results**: Display helpful message with suggestions to broaden filters, maintain filter state
- **Offline State**: Show cached data with indicator that real-time features unavailable, graceful degradation
- **Permission Errors**: API returns clear error messages when unauthorized actions attempted (403 Forbidden), toast notifications
- **Long Content**: Truncate bios/reviews with "read more" expansion for clean layouts, preserve formatting
- **Rate Limiting**: API blocks excessive requests (100/min per user) with clear error message to prevent abuse, countdown timer
- **Content Moderation**: Automatic flagging of inappropriate language/spam patterns triggers moderation review before publishing, clear feedback
- **Token Expiration**: JWT-like tokens expire after 7 days, triggering auto-logout with notification and redirect to home
- **Invalid Data**: API validates all inputs (email format, password length, required fields, price ranges) before processing with specific error messages
- **Malicious Content**: XSS protection through content sanitization removes HTML/script tags from user input, prevents injection attacks
- **Session Tracking**: Inactive sessions cleaned up after 30s without heartbeat, prevents zombie sessions
- **Price Range Validation**: Enforces minimum $0, maximum $1,000,000, ensures min < max with clear error messages
- **Empty States**: Thoughtful empty state designs for no results, no articles, no reviews with contextual suggestions
- **Loading States**: Skeleton loaders prevent layout shift, maintain aspect ratios, smooth transitions when content arrives
- **Network Errors**: Graceful error handling with retry options, cached data display, clear error messages
- **Concurrent Edits**: Last write wins strategy with updated timestamps, clear feedback on save
- **Mobile Responsiveness**: Adaptive layouts, collapsible filters, touch-friendly targets (44px minimum), horizontal scrolling for nav overflow

## Design Direction

The design should feel professional yet approachable—trustworthy enough for serious fitness decisions but welcoming to casual browsers. A clean, modern interface with clear hierarchy guides users efficiently through search and discovery. The aesthetic balances minimal elegance (lots of breathing room, clear typography) with rich information (detailed profiles, reviews, stats) to serve both quick browsing and deep research.

## Color Selection

Complementary palette combining energizing warm tones with calming cool accents to represent both fitness motivation and trustworthy professionalism.

- **Primary Color**: Deep Teal `oklch(0.45 0.08 210)` - Communicates trust, professionalism, and wellness; used for CTAs and brand elements
- **Secondary Colors**: Soft Gray `oklch(0.95 0.01 210)` for backgrounds; Medium Gray `oklch(0.65 0.02 210)` for subtle UI elements
- **Accent Color**: Vibrant Orange `oklch(0.68 0.17 45)` - Energetic call-to-action color for key interactions and ratings
- **Foreground/Background Pairings**: 
  - Background (White `oklch(1 0 0)`): Dark Gray text `oklch(0.25 0.02 210)` - Ratio 12.8:1 ✓
  - Card (Light Gray `oklch(0.98 0.01 210)`): Dark Gray text `oklch(0.25 0.02 210)` - Ratio 12.3:1 ✓
  - Primary (Deep Teal): White text `oklch(1 0 0)` - Ratio 7.2:1 ✓
  - Secondary (Soft Gray): Dark Gray text `oklch(0.25 0.02 210)` - Ratio 11.8:1 ✓
  - Accent (Vibrant Orange): White text `oklch(1 0 0)` - Ratio 4.9:1 ✓
  - Muted (Light Gray `oklch(0.96 0.01 210)`): Medium Gray text `oklch(0.50 0.02 210)` - Ratio 5.2:1 ✓

## Font Selection

Typography should balance modern professionalism with excellent readability for both quick scanning (directory listings) and extended reading (articles, reviews). Inter provides geometric clarity perfect for data-heavy interfaces while maintaining warmth.

- **Typographic Hierarchy**: 
  - H1 (Page Titles): Inter Bold/36px/tight (-0.02em) - Used for main headings
  - H2 (Section Headers): Inter SemiBold/28px/tight (-0.01em) - Profile names, article titles
  - H3 (Subsections): Inter SemiBold/20px/normal - Service categories, review headers
  - Body (Main Text): Inter Regular/16px/relaxed (1.6) - Descriptions, articles, reviews
  - Small (Meta Info): Inter Medium/14px/normal - Prices, locations, timestamps
  - Label (Form Fields): Inter Medium/14px/normal - Input labels, filter labels

## Animations

Animations should feel responsive and purposeful—confirming actions without slowing users down. Subtle micro-interactions provide tactile feedback that makes the interface feel polished and professional, while transitions maintain spatial context during navigation.

- **Purposeful Meaning**: Quick fade-ins for new content loading (200ms) convey freshness; smooth slide transitions for filters (250ms) show cause-effect; gentle pulse on real-time counter updates (300ms) draws attention without distraction
- **Hierarchy of Movement**: Primary actions (save profile, submit review) get satisfying press animation (scale 0.98, 100ms); search results fade-stagger in (50ms delays); profile cards lift on hover (translate -2px, shadow, 200ms) for discoverability

## Component Selection

- **Components**: 
  - `Card` - Vertical profile cards (3:4 aspect ratio) with cover image/video, article previews with hover states
  - `Button` - Primary (solid primary), Secondary (outline), Destructive (delete actions) with proper loading states
  - `Input`, `Textarea`, `Label` - Form fields for profiles and reviews with proper validation states
  - `Select`, `Slider` - Filter controls for search (location dropdown, price range slider)
  - `Dialog` - Auth modals, confirmation dialogs (delete profile)
  - `Tabs` - Switch between view modes (Grid/List/Carousel) and user dashboard views
  - `Avatar` - User profile images with fallback initials, overlaid on cover media
  - `Badge` - Role indicators (Trainer/Gym), status tags (Verified)
  - `Separator` - Visually divide trainer and gym sections
  - `ScrollArea` - Review lists, article content
  - `Skeleton` - Loading states for profiles and search results
  - `Carousel` - Custom carousel implementation with navigation controls and indicators

- **Customizations**: 
  - Star rating component using Phosphor star icons with filled/empty states
  - Real-time counter display with animated number increments
  - Vertical profile card (3:4 aspect ratio) with cover image/video support
  - Video autoplay on hover with play icon overlay
  - View mode switcher (Grid/List/Carousel) with Tabs component
  - Profile carousel with navigation arrows and dot indicators
  - Separated sections for trainers and gyms with section headers and icons
  - Advanced search filter panel with collapsible sections

- **States**: 
  - Buttons: Default (primary color) → Hover (slightly lighter) → Active (pressed scale) → Loading (spinner) → Disabled (muted, no interaction)
  - Inputs: Default (subtle border) → Focus (ring accent, border primary) → Error (border destructive, helper text) → Success (border green)
  - Cards: Default (flat) → Hover (elevated shadow, subtle translate up) → Active/Selected (border accent)

- **Icon Selection**: 
  - `MagnifyingGlass` - Search functionality
  - `User`, `UserCircle` - User profiles and accounts
  - `Barbell` - Trainer profiles and section headers
  - `Buildings` - Gym facilities and section headers
  - `Star` - Ratings (filled and empty states)
  - `ChatCircle` - Reviews and comments
  - `MapPin` - Location information
  - `FunnelSimple` - Filter controls
  - `Plus`, `PencilSimple`, `Trash` - CRUD operations
  - `SignIn`, `SignOut` - Authentication
  - `Article` - Content/articles section
  - `Users` - Online/visitor count display
  - `SquaresFour` - Grid view mode
  - `List` - List view mode
  - `CaretCircleRight` - Carousel view mode
  - `CaretLeft`, `CaretRight` - Carousel navigation
  - `Play` - Video indicator on hover

- **Spacing**: 
  - Section padding: `p-8` (desktop), `p-4` (mobile)
  - Card padding: `p-6`
  - Component gaps: `gap-6` (sections), `gap-4` (related elements), `gap-2` (tight groups)
  - Form field spacing: `space-y-4`
  - Grid gaps: `gap-6` (profile grid)

- **Mobile**: 
  - Navigation: Fixed bottom tab bar on mobile replacing top nav
  - Search filters: Collapsible drawer sheet instead of sidebar
  - Profile grid: Single column on mobile, 2 columns tablet, 3 columns desktop, 4 columns wide screens
  - Carousel: Shows 1 card on mobile, 2 on tablet, 3 on desktop
  - View mode switcher: Icon-only on small screens, text+icon on larger screens
  - Forms: Stack all inputs vertically, full-width buttons
  - Cards: Maintain 3:4 aspect ratio, reduce padding (`p-4`), smaller font sizes (12px body)
  - Cover media: Always display at full card width with proper aspect ratio
  - Real-time stats: Compact horizontal display in header on mobile
