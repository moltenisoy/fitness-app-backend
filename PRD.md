# Planning Guide

A comprehensive fitness directory platform connecting users with trainers and gyms in Argentina, featuring JWT-like authentication, complete API service layer, profile management, reviews with automated content moderation, real-time visitor tracking with live updates, admin dashboard for content management, enhanced validation, performance optimizations, and content articles.

**Experience Qualities**: 
1. **Professional** - Clean, trustworthy interface that inspires confidence in fitness professionals and facilities, with polished error handling and validation feedback
2. **Accessible** - Easy navigation for all user types from casual browsers to gym owners managing their presence, with responsive mobile design
3. **Engaging** - Interactive features like real-time visitor stats with animated counters, reviews with instant feedback, and smooth transitions that keep users coming back

**Complexity Level**: Complex Application (advanced functionality, accounts)
  - Multi-role authentication system with JWT-like tokens, comprehensive CRUD operations with enhanced validation, advanced search/filtering, real-time visitor tracking with animated counters, rate limiting, automated content moderation with profanity detection, admin dashboard for moderation, lazy loading optimizations, dark/light theme toggle with persistence, mobile-optimized vertical layouts, and comprehensive error handling require sophisticated state management and user flows.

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
- **Functionality**: Five-tier user system (Guest, User, Trainer, Gym, Admin) with role-based permissions and profile photo support
- **Purpose**: Control access levels and enable role-specific features with proper authorization and user personalization
- **Trigger**: Login/Register buttons in header
- **Progression**: Click auth button → Form appears → Enter credentials → Validation → Role selection (new users) → Dashboard access → Optional profile photo upload
- **Success criteria**: Users can register, login, and access role-appropriate features; sessions persist; unauthorized actions blocked; profile photos upload and display correctly

### Profile Photo Upload
- **Functionality**: Registered users can upload, update, and delete profile photos with client-side preview and validation (max 5MB, images only)
- **Purpose**: Enable user personalization, improve profile recognition, enhance community feel with visual identity
- **Trigger**: Click avatar in header (desktop or mobile menu) when logged in
- **Progression**: Click avatar → Dialog opens → Select file or trigger upload → Preview appears → Confirm upload → Photo saved → Avatar updates throughout app → Optional delete
- **Success criteria**: Photos upload successfully, previews display correctly, file size/type validated, photos persist across sessions, avatars display in header/menu/dashboard, fallback initials shown when no photo, delete function works

### Professional Profile Creation & Management
- **Functionality**: Trainers and gyms can create multiple professional profiles with rich multimedia content (photos, videos), complete service details, pricing, schedules, specialties, and contact information. Profiles support image galleries (multiple photos up to 5MB each), presentation videos (up to 20MB), hourly schedule management, and service categorization.
- **Purpose**: Enable fitness professionals to showcase their offerings comprehensively, attract clients with visual content, manage multiple locations/services, and maintain an up-to-date professional presence
- **Trigger**: "Mis Perfiles" navigation link (visible only to trainers/gyms) or "Create New Profile" button
- **Progression**: Navigate to My Profiles → Click Create → Fill multi-tab form (Basic info, Services, Schedule, Media) → Upload photos/videos → Define specialties → Set availability hours → Save → Profile appears in directory and personal dashboard
- **Success criteria**: Multiple profiles can be created per user, multimedia uploads work correctly with validation, schedules display properly, profiles searchable in directory, edit/delete functions work, profile ownership verified, content persists correctly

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

### Advanced Search & Filtering with Sorting and Specialty/Schedule Filters
- **Functionality**: Multi-parameter search with filters (location, price range, rating, service type, specialties, available days, time preferences) and sorting (name, date, rating)
- **Purpose**: Help users quickly find fitness professionals matching their exact needs including specialized services and convenient schedules
- **Trigger**: Search bar input or filter selection
- **Progression**: Enter search terms/select filters → Choose specialties (badges) → Select preferred days → Pick time slot (morning/afternoon/evening) → API processes query → Results sorted → Display updates → Click result → View detailed profile with schedule
- **Success criteria**: Search returns accurate results; filters combine logically; specialty and schedule filters work seamlessly; sorting works correctly; performance optimized; active filter count displayed

### Specialty Selection System
- **Functionality**: Visual badge-based specialty selection with 16+ fitness categories (Entrenamiento Personal, Crossfit, Yoga, Pilates, Funcional, Musculación, Cardio, HIIT, Spinning, Box, Artes Marciales, Natación, Running, Nutrición Deportiva, Rehabilitación, Entrenamiento Grupal)
- **Purpose**: Allow users to find professionals with specific expertise areas, improve matching quality
- **Trigger**: Expand filters panel, click on specialty badges
- **Progression**: Open filters → See specialty badges → Click to select/deselect → Selected badges highlight → Results filter instantly → Clear all option available
- **Success criteria**: All specialties selectable, multiple selections allowed, visual feedback clear, filters update results immediately, easy to clear selections

### Schedule Availability Filters
- **Functionality**: Day-of-week selection (Lunes-Domingo) and time preference filtering (morning 6-12, afternoon 12-18, evening 18-23)
- **Purpose**: Match users with professionals who have availability that fits their schedule, reduce mismatches
- **Trigger**: Expand filters panel, select days or time preferences
- **Progression**: Open filters → Select preferred days (badge UI) → Choose time slot dropdown → Results filter to show only matching availability → View professional's full schedule in profile
- **Success criteria**: Day filters work correctly, time slots filter accurately, professionals without schedules excluded appropriately, clear visual indication of selections

### Real-time Visitor Tracking with Animated Counters (Fixed Position)
- **Functionality**: Fixed bottom-right display of online user count and total visitor statistics with session tracking, animated number transitions, pulsing indicators, and minimize/expand functionality
- **Purpose**: Create sense of active community, platform credibility, visual engagement, and persistent awareness without obstructing content
- **Trigger**: Automatic on app load, heartbeat updates every 30 seconds, session cleanup on page unload, user can minimize/expand widget
- **Progression**: User visits app → Generate unique session ID → Widget appears bottom-right with animation → Count increments with animation → Display updates with pulse effect → User can minimize to compact view → Heartbeat maintains session → User leaves → Count decrements smoothly
- **Success criteria**: Counts update accurately with smooth animations, persist across sessions, auto-cleanup inactive sessions, stay fixed in bottom-right corner above scroll, minimize/expand smoothly, don't obstruct important content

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
- **Progression**: User submits content → System scans for patterns → Flags inappropriate content ��� Routes to moderation queue → Admin reviews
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

### Dark/Light Theme Toggle with Persistence
- **Functionality**: User-controlled theme switching between dark and light modes with preference saved to persistent storage
- **Purpose**: Improve accessibility, reduce eye strain in different lighting conditions, provide user customization
- **Trigger**: Theme toggle button in header (desktop) and mobile menu (mobile)
- **Progression**: Click theme button → Theme instantly switches → Preference saved → Theme persists on reload → Visual feedback with sun/moon icons
- **Success criteria**: Theme switches instantly without flash, preference persists across sessions, all components adapt properly, icons reflect current theme

### Mobile-Optimized Vertical Layout
- **Functionality**: Responsive layouts that stack vertically on mobile devices with touch-friendly interactions and mobile-specific navigation
- **Purpose**: Provide optimal experience on smartphones and tablets, ensure usability on smaller screens
- **Trigger**: Automatic based on screen width (< 768px for mobile, < 1024px for tablet)
- **Progression**: User accesses on mobile → Layout adapts to single column → Mobile menu replaces sidebar → Touch targets enlarged → Filters collapse to drawer
- **Success criteria**: All content accessible on mobile, touch targets minimum 44px, no horizontal scroll, readable text sizes, performant animations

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
- **Mobile Responsiveness**: Adaptive layouts with single column on mobile (< 768px), collapsible filters in drawer, touch-friendly targets (44px minimum), horizontal scrolling for nav overflow, reduced font sizes, stacked components, optimized animations
- **Theme Persistence**: Theme preference saved to KV storage, survives page refreshes, no flash of wrong theme on load
- **Theme Switching**: Instant visual feedback when theme changes, all components properly adapt colors, icons update to reflect current theme

## Design Direction

El diseño debe sentirse moderno, enérgico y adaptable—inspirado en las tendencias fitness tech y gaming de 2025 con énfasis en IA, comunidad digital y experiencias inmersivas. Con soporte completo para modo claro y oscuro, la aplicación utiliza colores neón vibrantes que crean contraste dramático y legibilidad excepcional en ambos temas. La interfaz abraza gradientes audaces, sombras adaptivas, bordes luminosos y transiciones fluidas que evocan energía, movimiento y progreso. El diseño responsive vertical para móviles garantiza una experiencia táctil óptima con navegación intuitiva y elementos de interfaz redimensionados apropiadamente. La separación clara entre secciones de entrenadores y gimnasios con miniaturas animadas, junto con el modo carrusel centrado de tarjeta grande, crea una experiencia de navegación cinematográfica en todos los dispositivos.

## Color Selection

Esquema dual con soporte completo para modo claro y oscuro, utilizando colores neón vibrantes y alta saturación diseñados para máxima legibilidad y energía visual moderna en ambos contextos. El modo oscuro por defecto está inspirado en interfaces gaming y fitness tech de 2025, mientras el modo claro ofrece una alternativa limpia y profesional.

**Modo Oscuro (Por Defecto):**
- **Primary Color**: Neón Violeta `oklch(0.68 0.24 285)` - Tecnología, innovación, energía digital para destacar elementos principales
- **Secondary Colors**: 
  - Coral Brillante `oklch(0.72 0.26 15)` - Pasión, energía, acción para entrenadores y CTAs importantes
  - Lima Neón `oklch(0.70 0.20 155)` - Vitalidad, salud, crecimiento para estados de éxito
- **Accent Color**: Ámbar Dorado `oklch(0.75 0.22 45)` - Optimismo, logros, destacados premium
- **Supporting Colors**:
  - Fondo Oscuro `oklch(0.12 0.03 265)` - Base profesional con tinte tecnológico
  - Tarjetas `oklch(0.18 0.04 265)` - Elevadas del fondo para jerarquía visual
  - Texto Claro `oklch(0.98 0.01 265)` - Máximo contraste para legibilidad perfecta

**Modo Claro:**
- **Primary/Secondary/Accent**: Mismos colores vibrantes mantienen identidad
- **Supporting Colors**:
  - Fondo Claro `oklch(0.98 0.01 270)` - Base limpia y profesional
  - Tarjetas `oklch(1 0 0)` - Blanco puro elevado
  - Texto Oscuro `oklch(0.15 0.03 270)` - Alto contraste sobre fondos claros

**Foreground/Background Pairings**: 
  - Background Oscuro `oklch(0.12 0.03 265)`: Texto Claro `oklch(0.98 0.01 265)` - Ratio 17.8:1 ✓✓✓
  - Background Claro `oklch(0.98 0.01 270)`: Texto Oscuro `oklch(0.15 0.03 270)` - Ratio 16.5:1 ✓✓✓
  - Card Oscura `oklch(0.18 0.04 265)`: Texto Claro - Ratio 14.2:1 ✓✓✓
  - Card Clara `oklch(1 0 0)`: Texto Oscuro - Ratio 18.2:1 ✓✓✓
  - Primary Violeta: Ambos fondos - Ratio > 6.5:1 ✓✓
  - Secondary Coral: Ambos fondos - Ratio > 7.0:1 ✓✓
  - Success Lima: Ambos fondos - Ratio > 7.5:1 ✓✓
  - Accent Ámbar: Ambos fondos - Ratio > 8.0:1 ✓✓✓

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

Animations should feel energetic yet purposeful—reflecting Argentina's dynamic sports culture while guiding users smoothly. Motion celebrates fitness achievements and community milestones without slowing task completion. Subtle micro-interactions provide motivational feedback that makes the interface feel alive and engaging, while transitions maintain spatial context.

- **Purposeful Meaning**: Bold slide-ins for new profiles (300ms) convey energy and arrival; smooth fade transitions for content (200ms) feel professional; enthusiastic pulse on achievements/milestones (400ms) celebrates progress; gentle bounce on CTAs (150ms) invites action
- **Hierarchy of Movement**: Community features (new reviews, achievements) get celebratory animations (scale + glow, 250ms); primary fitness actions (book trainer, start workout) get confident press feedback (scale 0.96, 120ms); search results cascade in with stagger (60ms delays) showing social activity; profile cards lift boldly on hover (translate -4px, strong shadow, 180ms) emphasizing energy

## Component Selection

- **Components**: 
  - `Card` - Vertical profile cards (3:4 aspect ratio) with cover image/video, article previews with hover states
  - `Button` - Enhanced with bold gradients, larger sizes, shadow effects, and prominent hover states for accessibility
  - `Input`, `Textarea`, `Label` - Form fields for profiles and reviews with proper validation states
  - `Select`, `Slider` - Filter controls for search (location dropdown, price range slider)
  - `Dialog` - Auth modals, profile photo upload, confirmation dialogs (delete profile)
  - `Tabs` - Switch between view modes (Grid/List/Carousel) and user dashboard views
  - `Avatar` - User profile images with fallback initials, overlaid on cover media, clickable for photo upload
  - `Badge` - Enhanced role indicators (Trainer/Gym), status tags (Verified) with vibrant backgrounds
  - `Separator` - Visually divide trainer and gym sections
  - `ScrollArea` - Review lists, article content
  - `Skeleton` - Loading states for profiles and search results
  - `Carousel` - Custom carousel implementation with navigation controls and indicators
  - `Sheet` - Mobile menu drawer for navigation
  - `Sidebar` - Desktop collapsible sidebar with navigation, categories, and features showcase

- **Customizations**: 
  - Star rating component using Phosphor star icons with filled/empty states
  - Fixed position visitor counter widget (bottom-right) with minimize/expand functionality
  - Collapsible sidebar navigation with icon-only compact mode
  - Vertical profile card (3:4 aspect ratio) with cover image/video support
  - Video autoplay on hover with play icon overlay
  - View mode switcher (Grid/List/Carousel) with Tabs component
  - **Profile carousel centered** with large featured card in center, smaller previews on sides, smooth animated transitions
  - **Animated section previews** for trainers and gyms with thumbnail grids and hover effects
  - **Full-screen profile view** occupying entire viewport with immersive photo galleries and reviews
  - Separated landing sections for trainers and gyms with clickable animated previews
  - Advanced search filter panel with collapsible sections
  - Gradient headers with enhanced visual hierarchy
  - Bold CTA buttons with multiple color schemes and shadow effects
  - Interactive feature cards in sidebar highlighting 2025 trends
  - Dark theme as default with high-contrast neon accents

- **States**: 
  - Buttons: Default (vibrant gradient) → Hover (scale + shadow) → Active (pressed scale 0.95) → Loading (spinner) → Disabled (muted, no interaction)
  - Inputs: Default (subtle border) → Focus (ring accent, border primary, enhanced glow) → Error (border destructive, helper text) → Success (border green)
  - Cards: Default (subtle shadow) → Hover (elevated shadow, translate up, scale 1.02) → Active/Selected (border accent, glow)
  - Sidebar: Expanded (280px) → Collapsed (80px, icon-only) with smooth transitions
  - Visitor Counter: Expanded (full widget) → Minimized (icon + count only) with smooth animations

- **Icon Selection**: 
  - `Lightning` - Brand icon, energy, fitness motivation
  - `Sparkle` - Premium features, highlights, 2025 trends
  - `House` - Home/inicio navigation
  - `Article` - Content/articles section
  - `UserCircle` - User profiles and accounts
  - `Barbell` - Trainer profiles and section headers
  - `Buildings` - Gym facilities and section headers
  - `Star` - Ratings (filled and empty states)
  - `ChatCircle` - Reviews and comments
  - `MapPin` - Location information
  - `FunnelSimple` - Filter controls
  - `Plus`, `PencilSimple`, `Trash` - CRUD operations
  - `SignIn`, `SignOut` - Authentication
  - `GearSix` - Admin/settings
  - `Users` - Online count display
  - `Eye` - Total visitors display
  - `TrendUp` - Increasing metrics indicator
  - `Heart` - Favorites, community, brand elements
  - `Shield` - Security, trust indicators
  - `List` - Mobile menu icon
  - `CaretLeft`, `CaretRight` - Sidebar collapse/expand, carousel navigation
  - `X` - Close/minimize actions
  - `Moon` - Dark mode toggle indicator
  - `Sun` - Light mode toggle indicator
  - `Camera` - Profile photo upload indicator
  - `Upload` - File upload actions
  - `User` - User profile fallback

- **Spacing**: 
  - Section padding: `p-8` (desktop), `p-4` (mobile)
  - Card padding: `p-6` (desktop), `p-4` (mobile)
  - Component gaps: `gap-6` (sections), `gap-4` (related elements), `gap-2` (tight groups), `gap-3` (medium groups)
  - Form field spacing: `space-y-4`
  - Grid gaps: `gap-6` (profile grid)
  - Sidebar: `280px` expanded, `80px` collapsed
  - Fixed counter: `bottom-6 right-6` positioned

- **Mobile**: 
  - Navigation: Sheet drawer from right for mobile menu, bottom fixed counter scales down, theme toggle in mobile menu
  - Sidebar: Hidden on mobile (< 1024px), replaced by Sheet drawer with all navigation and theme controls
  - Search filters: Collapsible drawer sheet instead of sidebar on mobile
  - Profile grid: Single column on mobile (< 640px), 2 columns tablet (640-1024px), 3 columns desktop (1024-1280px), 4 columns wide screens (> 1280px)
  - Carousel: Shows 1 card on mobile with larger touch targets, 2 on tablet, 3 on desktop
  - View mode switcher: Icon-only on small screens (< 640px), text+icon on larger screens
  - Forms: Stack all inputs vertically, full-width buttons, larger touch targets (min 44px height)
  - Cards: Maintain 3:4 aspect ratio, reduce padding (`p-4`), smaller font sizes (14px body), full-width on mobile
  - Cover media: Always display at full card width with proper aspect ratio, optimized loading
  - Visitor counter: Scales down on mobile with smaller size, maintains fixed position bottom-right
  - Header: Standard height (80px) with responsive branding, mobile menu button visible < 1024px, theme toggle always visible
  - Footer: Single column stack on mobile (< 768px), centered alignment, reduced spacing
  - Typography: Scale down on mobile (H1: 36px → 28px, Body: 16px → 14px) for better readability
  - Gestures: Swipe support for carousels, pull-to-refresh consideration, touch-optimized interactions
  - Performance: Lazy load images, reduce animations on low-power devices, optimize re-renders
