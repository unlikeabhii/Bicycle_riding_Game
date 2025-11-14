# Memory Maze - Browser Game

## Overview

Memory Maze is a browser-based interactive narrative game built with Phaser 3. The game allows players to navigate through a maze-like environment, collecting memories related to learning to ride a bicycle. Players interact with "memory houses" that trigger story popups, creating an emotional journey through fear, learning, and accomplishment.

The game is designed as a mobile-first web application with no build step required, making it simple to deploy and accessible across devices.

## Recent Changes

**November 14, 2025**
- Fixed Phaser 3 player rendering to use `scene.add.circle()` with physics instead of null image texture
- Created complete CSS file with styling for landing page, game, modals, buttons, and touch controls
- Fixed critical bug in H2 memory completion flow - now triggers final reflection regardless of PEDAL button interaction
- Added modal cleanup to prevent PEDAL button from appearing in subsequent dialogs
- Set up Python static file server workflow on port 5000 for Replit deployment
- Organized project structure with proper css/ and js/ folders

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Game Engine: Phaser 3 (CDN-based)**
- Phaser 3.60.0 loaded via CDN eliminates build dependencies
- Canvas-based rendering for smooth graphics performance
- Built-in Arcade physics engine for collision detection
- Rationale: Phaser provides mature 2D game capabilities without requiring complex build tooling, perfect for a lightweight browser game

**Rendering Approach**
- Pure graphics primitives (rectangles, circles) instead of sprite assets
- Dynamic shape generation reduces load time and asset management
- Responsive canvas sizing based on viewport dimensions
- Trade-off: Simpler graphics but faster initial load and easier maintenance

**Input Handling**
- Dual input system: keyboard arrows + touch D-pad overlay
- Touch controls positioned as fixed overlay elements
- Event listeners bridge DOM touch events to Phaser game state
- Design choice: Mobile-first approach ensures accessibility on all devices

**UI Modal System**
- HTML/CSS-based modal overlay for memory narratives
- Modal exists outside Phaser canvas for better text rendering and accessibility
- JavaScript bridge between Phaser collision events and DOM modal display
- Rationale: Native HTML modals provide better text legibility and ARIA support than canvas-rendered text

### Page Structure

**Two-page architecture:**

1. **Landing page (index.html)**: Marketing/tutorial content with standard HTML
2. **Game page (game.html)**: Minimal wrapper around Phaser canvas

This separation allows:
- Better SEO for landing content
- Cleaner game initialization (no DOM clutter)
- Easy navigation without full page reloads affecting game state

### Game Logic Architecture

**State Management**
- Game state stored in Phaser scene object properties
- House unlock status tracked per memory location
- Modal state prevents simultaneous popup displays
- Player position and movement managed by Phaser physics system

**Collision System**
- Static physics groups for immovable maze walls
- Overlap detection for player-house interactions
- Physics body colliders prevent wall penetration
- Chosen approach: Arcade physics provides sufficient accuracy for grid-based movement without Box2D complexity

**Memory Collection Flow**
1. Player overlaps with house hitbox
2. Collision callback checks unlock status
3. Modal displays memory text
4. House marked as unlocked
5. All houses unlocked triggers completion state

### Styling Architecture

**CSS Organization**
- Single stylesheet (css/style.css) for both landing and game pages
- Component-based class naming (.hero, .card, .modal, .touch-controls)
- Mobile-first responsive design with flexible layouts
- CSS custom properties for consistent theming (colors, spacing)

**Layout Strategy**
- Flexbox for button groups and control layouts
- Fixed positioning for touch controls overlay
- Centered modal with backdrop for memory displays
- Design principle: Maximize content visibility on small screens

## External Dependencies

### Third-Party Services

**Netlify (Hosting & Deployment)**
- Static site hosting with CDN distribution
- Drag-and-drop deployment option for non-technical users
- Automatic HTTPS and custom domain support
- No backend server required - pure static files
- Configuration via netlify.toml for build settings

**CDN Dependencies**

**Phaser 3 Framework**
- Source: jsDelivr CDN (https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.min.js)
- Version: 3.60.0 (pinned for stability)
- Purpose: Complete game engine including rendering, physics, input, and scene management
- No local fallback currently implemented
- Consideration: CDN provides caching benefits but creates external dependency

### Browser APIs

**Web Standards Used**
- Canvas API (via Phaser)
- Touch Events API for mobile controls
- Viewport meta tags for mobile optimization
- ARIA attributes for accessibility (modal dialog roles)

### No Backend Services

The application is entirely client-side:
- No database (game state not persisted)
- No authentication system
- No API endpoints
- No server-side logic

This architecture choice provides:
- Zero hosting costs on free tiers
- No server maintenance
- Instant deployment
- Perfect uptime via CDN
- Trade-off: No save functionality or multiplayer features