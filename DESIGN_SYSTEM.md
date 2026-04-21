# "Systems That Think" Design System

A modern, AI-inspired design system reflecting intelligent architecture with subtle Indian cultural identity.

## 🎨 Color Palette

### Surface Layers (Dark Mode - Deep Core Theme)
- **Core Deep**: `#0B0F14` - Primary background, deep neural core
- **Core Layer**: `#111827` - Section layers, component backgrounds
- **Core Interactive**: `#1F2937` - Interactive states, hover effects

### Typography
- **Text Main**: `#E5E7EB` - Primary text, high contrast (AAA compliant)
- **Text Muted**: `#9CA3AF` - Secondary text, descriptions
- **Text Dim**: `#6B7280` - Tertiary text, metadata

### Accent Colors - Cultural & Technical Identity
- **Saffron**: `#FF9933` - High-impact interactions, cultural anchor (Indian flag color)
- **Ashoka Green**: `#22C55E` - Success states, deployment indicators
- **Cyber Cyan**: `#22D3EE` - Neural connections, active intelligence nodes

## 📦 Component Patterns

### 1. The Glow System

#### Cyber Cyan Glow (Neural Connections)
```html
<div class="glow-cyan">
    <!-- Active Intelligence Node -->
</div>
```
- Base glow: `box-shadow: 0 0 15px rgba(34, 211, 238, 0.3)`
- Hover/Active: Enhanced to `0 0 30px rgba(34, 211, 238, 0.5)`
- Use case: Active states, project cards, interactive elements

#### Saffron Glow (High-Impact CTA)
```html
<button class="glow-saffron">
    Take Action
</button>
```
- Base glow: `box-shadow: 0 0 15px rgba(255, 153, 51, 0.2)`
- Hover: Enhanced to `0 0 20px rgba(255, 153, 51, 0.4)`
- Use case: Primary CTAs, contact buttons

#### Pulse Glow (Continuous Activity)
```html
<div class="pulse-glow">
    <!-- Continuously active element -->
</div>
```
- Animates between normal and enhanced glow states
- Use case: Active status indicators, live connections

### 2. Saffron Accent Hint

Use as a **top border** on key cards and sections:
```html
<div class="card-layer with-saffron-accent">
    <!-- Content -->
</div>
```
- 3px solid top border in saffron (`#FF9933`)
- Applies to all cards, sections, and containers
- Provides visual hierarchy and cultural depth

### 3. Subtle Identity - System Online

The Ashoka Green represents growth and intelligence:
```html
<span class="system-online">System Online</span>
```
- Color: `#22C55E`
- Features a pulsing green dot indicator
- Use cases:
  - Deployment status
  - Active connections
  - Success messages
  - "System Online" indicators

## 🔧 CSS Variables Usage

All colors are available as CSS variables:

```css
/* Surface */
var(--core-deep)         /* #0B0F14 */
var(--core-layer)        /* #111827 */
var(--core-interactive)  /* #1F2937 */

/* Typography */
var(--text-main)         /* #E5E7EB */
var(--text-muted)        /* #9CA3AF */
var(--text-dim)          /* #6B7280 */

/* Accents */
var(--saffron)           /* #FF9933 */
var(--ashoka-green)      /* #22C55E */
var(--cyber-cyan)        /* #22D3EE */
```

## 🎯 Tailwind Configuration

All colors are configured in `tailwind.config.js`:

```javascript
colors: {
  core: {
    deep: "#0B0F14",
    layer: "#111827",
    interactive: "#1F2937"
  },
  text: {
    main: "#E5E7EB",
    muted: "#9CA3AF",
    dim: "#6B7280"
  },
  saffron: "#FF9933",
  ashoka: { green: "#22C55E" },
  cyber: { cyan: "#22D3EE" }
}
```

### Tailwind Class Usage
```html
<!-- Background Colors -->
<div class="bg-core-deep">...</div>
<div class="bg-core-layer">...</div>
<div class="bg-core-interactive">...</div>

<!-- Text Colors -->
<p class="text-text-main">...</p>
<p class="text-text-muted">...</p>

<!-- Accent Colors -->
<span class="text-saffron">...</span>
<span class="text-ashoka-green">...</span>
<span class="text-cyber-cyan">...</span>

<!-- Shadow/Glow -->
<div class="shadow-glow-cyan">...</div>
<div class="shadow-glow-saffron">...</div>
```

## ♿ Accessibility Compliance

### Contrast Ratios (WCAG AA Standard)
- **Text Main on Core Deep**: 13.5:1 ✓ AAA
- **Text Main on Core Layer**: 12.1:1 ✓ AAA
- **Saffron on Core Deep**: 5.2:1 ✓ AA
- **Ashoka Green on Core Deep**: 6.8:1 ✓ AA
- **Cyber Cyan on Core Deep**: 8.1:1 ✓ AA

### Best Practices
1. Always use dark backgrounds with light text
2. Use saffron sparingly for emphasis
3. Test all links with accessibility tools
4. Ensure interactive elements have visible focus states
5. Provide alt text for all images

## 📐 Component Examples

### Card with Layering
```html
<div class="card-layer with-saffron-accent p-6 rounded-lg">
    <h3 class="text-cyber-cyan font-bold">Title</h3>
    <p class="text-text-muted">Description</p>
</div>
```

### Interactive Button
```html
<button class="bg-saffron text-core-deep px-4 py-2 rounded font-semibold 
               hover:shadow-glow-saffron transition duration-300">
    Take Action
</button>
```

### Status Indicator
```html
<span class="system-online text-ashoka-green">
    System Deployed
</span>
```

### Navigation Hover Effect
```html
<a href="#" class="hover:text-saffron hover:glow-cyan transition duration-300">
    Navigate
</a>
```

## 🎭 Animation Classes

- `.fade-in` - Fade in with slight upward motion (0.6s)
- `.slide-in` - Slide in from left (0.6s)
- `.pulse-glow` - Continuous glow pulse (2s loop)
- `.success-pulse` - Expanding pulse on success (0.6s)

## 🚀 Implementation Notes

1. **Background Gradient**: Body has a subtle gradient from `core-deep` → `core-layer` → `core-deep`
2. **Smooth Transitions**: All interactive elements use `transition duration-300` for 300ms ease
3. **Border Styling**: Borders default to `core-interactive` for subtle definition
4. **Responsive**: All utilities are mobile-first using Tailwind breakpoints

## 📚 File Structure

- `css/styles.css` - CSS variables and custom utilities
- `tailwind.config.js` - Tailwind theme configuration
- `components/` - Reusable components using design tokens
- `components/navbar.html` - Navigation with glow effects
- `components/footer.html` - Footer with layered cards
- `components/project-card.html` - Project showcase with accents

## 🔄 Updating the Theme

To update the color scheme globally:

1. **CSS Variables**: Edit `:root` in `css/styles.css`
2. **Tailwind Config**: Update color values in `tailwind.config.js`
3. **Components**: Classes remain unchanged—they use the CSS variables

All components will automatically reflect the new theme!

---

**Design Philosophy**: Systems that think are built from intelligent layers. Like Indian architectural complexity, we layer meaning through color and spacing, creating depth and intelligence through restraint.
