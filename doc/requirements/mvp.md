# JustForHue – MVP Requirements Document

**Version:** 1.0  
**Date:** October 2025  
**Author:** Oli Meimberg  
**Project Type:** Web Application (Color Palette Generator)  
**URL (Prototype):** https://uicolors.app/generate/5fef63  

---

## 1. Purpose & Scope

**Objective:**  
JustForHue is a simple, fast web tool that allows designers and developers to generate color palettes from a base color, preview them in UI components, and export or save them for future use.

**MVP Scope:**
- Input a primary color (HEX/RGB) or random
- Optional: input or auto-suggest a secondary color
- Generate 5–10-shade scales for primary and secondary
- Harmony-matched secondary (complementary or analogous)
- Preview in simple UI components (primary/secondary)
- Export or save palettes (basic)
- Mobile-responsive, fast, intuitive UI

**Out of Scope for MVP:**
- Full user accounts and cloud saving
- Advanced color theory tools
- Team collaboration or marketplace features

---

## 2. Target Users & Personas

| Persona | Description | Goals |
|----------|--------------|-------|
| **Diana (Designer)** | UI/UX designer looking for quick color palettes | Quickly test and visualize harmonious palettes |
| **Frank (Frontend Dev)** | Developer using Tailwind or CSS variables | Export usable palettes for code integration |
| **Harald (Hobbyist)** | Creative experimenting with colors | Enjoy exploring color ideas quickly and visually |

---

## 3. User Stories

1. As a user, I can enter or paste a color code (HEX/RGB) to generate a palette.  
2. As a user, I can hit “Random” or press the spacebar to get a new color suggestion.  
3. As a user, I can see a range of lighter/darker shades based on my base color.  
4. As a user, I can preview the palette applied to sample UI elements.  
5. As a user, I can export the palette (CSS, Tailwind config, or PNG).  
6. As a user, I can save palettes locally and view them later.  
7. As a mobile user, I can use the app comfortably on my phone or tablet.

8. As a user, I can choose a harmony mode (complementary or analogous) to generate a secondary palette that matches my primary.  
9. As a user, I can override the suggested secondary color with my own.  
10. As a user, I can export both primary and secondary palettes together.  

---

## 4. Functional Requirements

### 4.1 Palette Generation
- Input field for HEX and RGB colors  
- Random color button + spacebar shortcut  
- Algorithm generates 5–10 shades from the primary color  
- Display swatches with HEX values  
- Secondary palette: by choice of user or auto-suggested via harmony mode  

#### 4.1.1 Harmony Modes (MVP)
- Complementary: secondary hue = primary hue ± 180°  
- Analogous: secondary hue = primary hue ± 30° (pick nearest)  
- Lock lightness/chroma ranges so both scales are visually balanced  
- Ensure WCAG AA contrast for text on key steps (e.g., 500 on white/black)  
- Allow manual override of suggested secondary base color

#### 4.1.2 Scale Rules
- Use Tailwind scale steps 50–950; optionally support compact 5–10 evenly spaced stops  
- Token naming: `primary-50..950`, `secondary-50..950`, `neutral-50..950`; optional `accent-500` or full `accent-50..950`  
- Maintain even lightness deltas (ΔL ≈ 8–12 per step) for perceptual balance  
- Keep neutral ramp option: derive grayscale based on primary for UI backgrounds  
- Provide delta constraints: min contrast between adjacent steps >= 1.1

### 4.2 UI Preview
- Display sample components (buttons, text, cards)  
- Toggle light/dark preview mode  
- Show HEX and utility class (e.g., `bg-green-500`) next to each color  
- Primary/secondary toggle and combined preview (e.g., primary button + secondary accent)
 - Default backgrounds: light `#f9fafb`, dark `#111827`; avoid pure white/black  
 - Apply colors via tokens (no hardcoded values in components)

### 4.3 Export / Save
- **Export formats:**
  - CSS variables  
  - Tailwind snippet  
  - PNG preview image  
  - JSON design tokens  
- **Save locally:** via `localStorage`  
- “My Palettes” view for browsing saved palettes
 - Export includes both primary and secondary scales when present
 - Export preserves token names and Tailwind scales (50–950)

### 4.4 Interface & Navigation
- Single-page layout for color generation + preview  
- Minimal navigation: Home, My Palettes, About  
- Responsive layout (mobile, tablet, desktop)  
- Keyboard shortcuts (Enter = generate, Space = randomize)

### 4.5 Performance / Backend
- Pure client-side generation (JavaScript)  
- Optional minimal backend (Node.js / Express) for saved palettes  
- Local caching for faster load times

---

## 5. Non-Functional Requirements

| Category | Requirement |
|-----------|--------------|
| **Performance** | Generate and display palette within 2 s |
| **Reliability** | Works across latest Chrome, Firefox, Safari |
| **Security** | Safe handling of any user data (future login) |
| **Scalability** | Static or serverless deploy, ready to scale |
| **Maintainability** | Modular React components, clean structure |
| **Usability** | Intuitive controls, minimal clicks |
| **Accessibility** | Keyboard nav, WCAG AA contrast compliance |
| **Responsiveness** | Mobile-first layout |
| **Language** | English only (MVP) |

### 5.1 Design & System Principles
- Use HSL for hue adjustments; LAB/OKLCH for perceptual lightness consistency.  
- Follow token naming and Tailwind scales: `*-50..950`.  
- Ensure WCAG 2.1 AA contrast; provide contrast report/indicator on failures.  
- UI preview components proportions: radius 6–8px, padding 12–16px, base font 14–16px.  
- Default preview backgrounds: `#f9fafb` (light), `#111827` (dark).  
- Export-ready by default: Tailwind config, CSS variables, JSON tokens.  
- Human-centered defaults: mid-saturation, medium-contrast palettes; offer brand/neutral/experimental modes.  
- Avoid unnecessary flourish (gradients/animations) unless functional.  
- Prefer atomic components; separate tokens/visual logic from business logic.

---

## 6. Technical Stack

| Layer | Technology |
|--------|-------------|
| **Frontend** | Next.js (React 18+) |
| **Styling** | Tailwind CSS |
| **Color Library** | `chroma.js` or `tinycolor2` |
| **Storage** | LocalStorage (MVP), optional SQLite/PG |
| **Backend (optional)** | Node.js + Express (for palette saving) |
| **Hosting** | Vercel, Netlify, or self-hosted Nginx |
| **CI/CD** | GitHub Actions (build + deploy) |

---

## 7. Success Metrics

| Metric | Target |
|---------|--------|
| Palette generation time | < 2 seconds |
| Users who export palettes | > 50% |
| Returning users | > 25% within first month |
| Mobile usability rating | > 90% satisfaction |
| Bug rate | < 1% error sessions |

---

## 8. MVP Milestones

| Milestone | Deliverable |
|------------|--------------|
| **M1 – Core Generation** | Input + random + primary color scale display |
| **M2 – UI Preview** | Basic UI components with palette preview |
| **M3 – Harmony Secondary** | Complementary/analogous secondary + dual preview |
| **M4 – Export Tools** | Copy-to-clipboard & file exports (dual palettes) |
| **M5 – Local Save** | Save and load palettes from localStorage |
| **M6 – Responsive UI & Launch** | Mobile design, accessibility, deployment |

---

## 9. Risks & Mitigations

| Risk | Mitigation |
|------|-------------|
| Poor contrast in generated colors | Add contrast checker (WCAG 2.1) |
| Export formats insufficient | Survey early users for preferred formats |
| Slow performance on mobile | Optimize libraries and reduce re-renders |
| LocalStorage data loss | Communicate limitation, plan cloud sync later |

---

## 10. Future Enhancements (Post-MVP)

- User accounts with cloud-sync  
- Palette sharing links  
- Collaboration & feedback tools  
- API for developers  
- Advanced generation (complementary, triadic, gradient)  
- AI-suggested color combinations  
- Figma / Adobe plugin integration

---

## 11. Glossary

| Term | Definition |
|------|-------------|
| **Hue** | Farbton – the position of a color on the color wheel |
| **Palette** | A collection of related colors |
| **Shade/Tint** | Darker/lighter variations of a base color |
| **WCAG** | Web Content Accessibility Guidelines |

---

## 12. Tagline Ideas
- “Color palettes, just for hue.”  
- “Smart colors made personal.”  
- “Generate, preview, and export beautiful palettes.”  
- “Design with hue in mind.”

---

© 2025 JustForHue — MVP Specification
