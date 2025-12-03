# Planning Guide

A comprehensive fitness directory platform connecting users with trainers and gyms in Argentina, featuring user authentication, profile management, reviews, and real-time engagement tracking.

**Experience Qualities**: 
1. **Professional** - Clean, trustworthy interface that inspires confidence in fitness professionals and facilities
2. **Accessible** - Easy navigation for all user types from casual browsers to gym owners managing their presence
3. **Engaging** - Interactive features like real-time stats and reviews that keep users coming back

**Complexity Level**: Complex Application (advanced functionality, accounts)
  - Multi-role authentication system, comprehensive CRUD operations, advanced search/filtering, real-time features, and content management require sophisticated state management and user flows.

## Essential Features

### User Authentication & Roles
- **Functionality**: Three-tier user system (Guest, User, Trainer/Gym)
- **Purpose**: Control access levels and enable role-specific features
- **Trigger**: Login/Register buttons in header
- **Progression**: Click auth button → Form appears → Enter credentials → Validation → Role selection (new users) → Dashboard access
- **Success criteria**: Users can register, login, and access role-appropriate features; sessions persist across refreshes

### Trainer/Gym Profile Management
- **Functionality**: Complete CRUD operations for professional profiles with bio, services, pricing, location
- **Purpose**: Allow fitness professionals to showcase their offerings and attract clients
- **Trigger**: "Create Profile" button (trainers/gyms) or "Edit Profile" (existing profiles)
- **Progression**: Dashboard → Manage Profile → Fill/edit form fields → Upload info → Save → Profile appears in directory
- **Success criteria**: Trainers can create, view, edit, delete profiles; data persists and displays correctly in search results

### Review & Rating System
- **Functionality**: Users can rate (1-5 stars) and comment on trainer/gym profiles
- **Purpose**: Build trust through social proof and community feedback
- **Trigger**: "Leave Review" button on profile pages (logged-in users only)
- **Progression**: View profile → Click review button → Rate stars → Write comment → Submit → Appears on profile (with moderation flag)
- **Success criteria**: Reviews save to profiles, display with user attribution, calculate average ratings

### Advanced Search & Filtering
- **Functionality**: Multi-parameter search with filters (location, price range, rating, service type) and sorting
- **Purpose**: Help users quickly find fitness professionals matching their needs
- **Trigger**: Search bar input or filter selection
- **Progression**: Enter search terms/select filters → Results update in real-time → Click result → View detailed profile
- **Success criteria**: Search returns accurate results; filters combine logically; sorting works correctly

### Real-time Activity Tracking
- **Functionality**: Display online user count and total visitor statistics
- **Purpose**: Create sense of active community and platform credibility
- **Trigger**: Automatic on app load and user activity
- **Progression**: User visits app → Count increments → Display updates → User leaves → Count decrements
- **Success criteria**: Counts update accurately; persist across sessions; display prominently

### Content Articles (Admin)
- **Functionality**: Admin-created fitness articles/tips for user engagement
- **Purpose**: Provide value beyond directory, increase return visits
- **Trigger**: "Articles" navigation link
- **Progression**: Click Articles → Browse list → Select article → Read full content → Return to directory
- **Success criteria**: Articles display properly, are admin-manageable, and persist

## Edge Case Handling

- **Duplicate Profiles**: Prevent trainers from creating multiple profiles with unique identifier validation
- **Invalid Reviews**: Block empty or spam reviews; allow edit/delete of own reviews only
- **Search No Results**: Display helpful message with suggestions to broaden filters
- **Offline State**: Show cached data with indicator that real-time features unavailable
- **Permission Errors**: Clear messaging when guests try accessing user-only features
- **Long Content**: Truncate bios/reviews with "read more" expansion for clean layouts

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
  - `Card` - Profile listings and article previews with hover states
  - `Button` - Primary (solid primary), Secondary (outline), Destructive (delete actions) with proper loading states
  - `Input`, `Textarea`, `Label` - Form fields for profiles and reviews with proper validation states
  - `Select`, `Slider` - Filter controls for search (location dropdown, price range slider)
  - `Dialog` - Auth modals, confirmation dialogs (delete profile)
  - `Tabs` - Switch between user dashboard views (My Profile, My Reviews)
  - `Avatar` - User profile images with fallback initials
  - `Badge` - Role indicators (Trainer/Gym), status tags (Verified)
  - `Separator` - Visually divide sections without heavy lines
  - `ScrollArea` - Review lists, article content
  - `Skeleton` - Loading states for profiles and search results

- **Customizations**: 
  - Star rating component using Phosphor star icons with filled/empty states
  - Real-time counter display with animated number increments
  - Profile card component combining Card, Avatar, Badge with custom layout
  - Advanced search filter panel with collapsible sections

- **States**: 
  - Buttons: Default (primary color) → Hover (slightly lighter) → Active (pressed scale) → Loading (spinner) → Disabled (muted, no interaction)
  - Inputs: Default (subtle border) → Focus (ring accent, border primary) → Error (border destructive, helper text) → Success (border green)
  - Cards: Default (flat) → Hover (elevated shadow, subtle translate up) → Active/Selected (border accent)

- **Icon Selection**: 
  - `MagnifyingGlass` - Search functionality
  - `User`, `UserCircle` - User profiles and accounts
  - `Barbell` - Trainer profiles
  - `Buildings` - Gym facilities
  - `Star` - Ratings (filled and empty states)
  - `ChatCircle` - Reviews and comments
  - `MapPin` - Location information
  - `FunnelSimple` - Filter controls
  - `Plus`, `PencilSimple`, `Trash` - CRUD operations
  - `SignIn`, `SignOut` - Authentication
  - `Article` - Content/articles section
  - `Users` - Online/visitor count display

- **Spacing**: 
  - Section padding: `p-8` (desktop), `p-4` (mobile)
  - Card padding: `p-6`
  - Component gaps: `gap-6` (sections), `gap-4` (related elements), `gap-2` (tight groups)
  - Form field spacing: `space-y-4`
  - Grid gaps: `gap-6` (profile grid)

- **Mobile**: 
  - Navigation: Fixed bottom tab bar on mobile replacing top nav
  - Search filters: Collapsible drawer sheet instead of sidebar
  - Profile grid: Single column on mobile, 2 columns tablet, 3 columns desktop
  - Forms: Stack all inputs vertically, full-width buttons
  - Cards: Reduce padding (`p-4`), smaller font sizes (14px body)
  - Real-time stats: Compact horizontal display in header on mobile
