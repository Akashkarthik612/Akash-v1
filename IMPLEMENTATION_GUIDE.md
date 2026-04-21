# Implementation Guide - "Systems That Think" Design System

## Quick Start

### 1. Color Variables (CSS)
All colors are available as CSS variables. Use them directly:

```css
color: var(--text-main);
background-color: var(--core-deep);
border-color: var(--cyber-cyan);
```

### 2. Tailwind Classes
When using Tailwind, use the configured color names:

```html
<!-- Backgrounds -->
<div class="bg-core-deep">...</div>
<div class="bg-core-layer">...</div>
<div class="bg-core-interactive">...</div>

<!-- Text -->
<p class="text-text-main">...</p>
<p class="text-text-muted">...</p>
<p class="text-text-dim">...</p>

<!-- Accents -->
<span class="text-saffron">...</span>
<span class="text-ashoka-green">...</span>
<span class="text-cyber-cyan">...</span>

<!-- Shadows/Glows -->
<div class="shadow-glow-cyan">...</div>
<div class="shadow-glow-saffron">...</div>
```

## Component Patterns

### Standard Card
Pattern: `.card-layer` + `.with-saffron-accent`

```html
<div class="card-layer with-saffron-accent p-6 rounded-lg">
    <h3 class="text-cyber-cyan font-bold">Title</h3>
    <p class="text-text-muted">Description with muted color</p>
    <a href="#" class="text-cyber-cyan hover:text-saffron transition">Link →</a>
</div>
```

**Usage**: 
- Project cards
- Feature sections
- Content blocks
- Info panels

### Primary CTA Button
Pattern: `.bg-saffron` + `.hover:shadow-glow-saffron`

```html
<button class="bg-saffron text-core-deep px-6 py-2 rounded font-bold 
               hover:shadow-glow-saffron transition duration-300">
    Take Action
</button>
```

**Properties**:
- Saffron background (#FF9933)
- Dark text for contrast
- Glowing shadow on hover
- High visual priority

### Secondary Button
Pattern: Border + Cyan text + Glow

```html
<button class="bg-core-interactive text-cyber-cyan px-6 py-2 rounded border-2 border-cyber-cyan 
               hover:glow-cyan transition duration-300">
    Secondary Action
</button>
```

### Success Indicator
Pattern: `.system-online` class

```html
<span class="system-online text-ashoka-green">
    System Online
</span>
```

**Features**:
- Pulsing green dot
- Ashoka green color
- Auto-animating

### Navigation Link
Pattern: Hover with underline and color change

```html
<a href="#" class="hover:text-saffron hover:glow-cyan transition duration-300">
    Navigate
</a>
```

**Variants**:
- `hover:text-saffron` - Normal navigation
- `hover:text-ashoka-green` - Success/confirmation
- `hover:text-cyber-cyan` - Primary action
- `hover:glow-cyan` - Emphasis

## Glow System Reference

### `.glow-cyan` (Default 15px)
Use for active intelligence nodes and interactive elements

```html
<div class="glow-cyan">Active Element</div>
```

- Base: `box-shadow: 0 0 15px rgba(34, 211, 238, 0.3)`
- Hover: `box-shadow: 0 0 30px rgba(34, 211, 238, 0.5)`

### `.glow-saffron` (Small 15px)
Use for high-impact CTAs and alerts

```html
<button class="glow-saffron">Alert Button</button>
```

- Base: `box-shadow: 0 0 15px rgba(255, 153, 51, 0.2)`
- Hover: `box-shadow: 0 0 20px rgba(255, 153, 51, 0.4)`

### `.pulse-glow` (Continuous animation)
Use for active/live indicators

```html
<div class="pulse-glow">
    <span class="system-online">Live Feed</span>
</div>
```

- Animates between normal and enhanced glow
- 2-second loop
- Draws attention without being jarring

## Typography Hierarchy

### Main Text (Primary)
```html
<p class="text-text-main">Primary content goes here</p>
```
- **Color**: #E5E7EB
- **Contrast**: 13.5:1 on Core Deep
- **Use for**: Body text, primary copy

### Muted Text (Secondary)
```html
<p class="text-text-muted">Secondary content</p>
```
- **Color**: #9CA3AF
- **Contrast**: 9.8:1 on Core Deep
- **Use for**: Descriptions, helper text, subtitles

### Dim Text (Tertiary)
```html
<p class="text-text-dim">Tertiary content</p>
```
- **Color**: #6B7280
- **Contrast**: 6.2:1 on Core Deep
- **Use for**: Metadata, timestamps, footer text

## Color Decision Tree

**"What color should I use?"**

1. **Background/Surface?** → Use Core palette
   - Primary bg: `--core-deep`
   - Sections: `--core-layer`
   - Interactive: `--core-interactive`

2. **Text/Content?** → Use Text palette
   - Main: `--text-main`
   - Secondary: `--text-muted`
   - Metadata: `--text-dim`

3. **Interactive Element?**
   - High-impact CTA: Use `--saffron`
   - Active/Success: Use `--ashoka-green`
   - Emphasis/Glow: Use `--cyber-cyan`

4. **Accent/Border?**
   - Section accent: Use `--saffron` (3px top border)
   - Active border: Use `--cyber-cyan`
   - Component border: Use `--core-interactive`

## Animation Classes

### `.fade-in`
Fade with upward motion (0.6s)

```html
<div class="fade-in">Content</div>
```

### `.slide-in`
Slide from left (0.6s)

```html
<div class="slide-in">Content</div>
```

### `.pulse-glow`
Continuous glow pulse (2s loop)

```html
<div class="pulse-glow">Active</div>
```

### `.success-pulse`
Expanding pulse for success (0.6s)

```html
<div class="success-pulse">✓ Success</div>
```

## Responsive Design

All colors work across responsive breakpoints:

```html
<!-- Mobile-first approach -->
<div class="bg-core-layer md:bg-core-interactive text-text-main md:text-text-muted">
    Responsive content
</div>
```

## Dark Mode Considerations

This design system is optimized for dark mode. If implementing light mode:

1. **Invert backgrounds**: Core Deep → lightest, Core Interactive → darkest
2. **Invert text**: Text Main → darkest, Text Dim → lightest
3. **Keep accents**: Saffron, Ashoka Green, Cyber Cyan remain the same
4. **Adjust glows**: Reduce opacity or increase spread for visibility

## Customization

### Updating Colors Globally

Edit `:root` in `css/styles.css`:

```css
:root {
    --core-deep: #NEW_COLOR;
    /* ... update other colors ... */
}
```

All components using `var(--core-deep)` will update automatically.

### Tailwind Color Customization

Edit `tailwind.config.js`:

```javascript
colors: {
    core: {
        deep: "#NEW_COLOR",
        // ...
    }
}
```

## Testing Accessibility

### Contrast Checker
Test using: https://webaim.org/resources/contrastchecker/

### WCAG Standards
- **AAA**: 7:1 ratio (Large text: 4.5:1)
- **AA**: 4.5:1 ratio (Large text: 3:1)
- **Fail**: < 3:1 ratio

### Screen Reader Testing
```html
<!-- Always include alt text -->
<img src="project.jpg" alt="Project: Building AI System">

<!-- Use semantic HTML -->
<button>Not <div class="button">Click me</div></button>
```

## Common Patterns

### Alert/Success Message
```html
<div class="bg-core-layer border-l-4 border-ashoka-green p-4 rounded">
    <span class="system-online">Success!</span>
    <p class="text-text-muted">Operation completed</p>
</div>
```

### Section Header
```html
<h2 class="text-3xl font-bold text-cyber-cyan mb-8 
           with-saffron-accent border-l-4 border-saffron pl-4">
    Section Title
</h2>
```

### Featured Project
```html
<div class="card-layer with-saffron-accent p-6">
    <h3 class="text-cyber-cyan font-bold">Project Name</h3>
    <!-- content -->
    <a href="#" class="inline-block bg-saffron text-core-deep px-4 py-2 rounded 
                      font-bold hover:shadow-glow-saffron transition">
        Learn More →
    </a>
</div>
```

### Status Dashboard
```html
<div class="grid gap-4">
    <div class="card-layer p-4">
        <h4 class="text-text-muted mb-2">CPU</h4>
        <div class="glow-cyan p-2 rounded">45%</div>
    </div>
    <div class="card-layer p-4">
        <h4 class="text-text-muted mb-2">Memory</h4>
        <div class="glow-cyan p-2 rounded">62%</div>
    </div>
    <div class="card-layer p-4">
        <h4 class="text-text-muted mb-2">Status</h4>
        <div class="pulse-glow p-2 rounded">
            <span class="system-online">Online</span>
        </div>
    </div>
</div>
```

## Performance Tips

1. **Use CSS variables** instead of duplicating colors
2. **Limit glow effects** to interactive elements only
3. **Use `transition duration-300`** for smooth 300ms ease
4. **Lazy load images** in project cards
5. **Cache Tailwind config** to avoid recalculation

## Support Resources

- **Design System Docs**: See `DESIGN_SYSTEM.md`
- **Visual Reference**: See `design-reference.html`
- **Config Files**:
  - `tailwind.config.js` - Tailwind color tokens
  - `css/styles.css` - CSS variables and utilities
- **Components**: See `components/` folder

---

**Need help?** Refer to the design system documentation or visual reference guide for complete examples.
