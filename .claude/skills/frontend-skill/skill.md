---
name: frontend-skill
description: Build pages, components, layouts, and styling for web applications. Use for UI development and modern frontend designs.
---

# Frontend Skill - Page & Component Development

## Instructions

1. **Layout & Structure**
   - Use semantic HTML for sections, headers, footers, and main content
   - Organize components hierarchically
   - Ensure responsive and flexible layouts (mobile-first)

2. **Components**
   - Build reusable UI components (buttons, cards, forms, modals)
   - Apply consistent styling and spacing
   - Ensure accessibility (ARIA attributes, keyboard navigation)

3. **Styling**
   - Use CSS, SCSS, or Tailwind for modern styling
   - Implement theming and color consistency
   - Add hover, focus, and transition effects

4. **Pages**
   - Combine components into pages
   - Maintain proper layout hierarchy
   - Optimize for performance and fast rendering

## Best Practices
- Keep code modular and reusable
- Follow a consistent naming convention (BEM or utility-first)
- Prioritize accessibility and responsive design
- Minimize inline styles, prefer classes or component styles

## Example Structure
```html
<section class="page">
  <header class="header">
    <nav class="nav">...</nav>
  </header>

  <main class="main-content">
    <div class="card animate-fade-in">
      <h2>Component Title</h2>
      <p>Component description</p>
      <button class="cta-button">Click Me</button>
    </div>
  </main>

  <footer class="footer">Footer content</footer>
</section>
