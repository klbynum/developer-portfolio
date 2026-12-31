
# Portfolio Dashboard Wireframe and Theme Design

## 1. Objective

Design a professional, responsive, and accessible homepage that
allows recruiters to explore my technical skills, qualifications,
and projects efficiently.

## 2. Dashboard Layout

The homepage will include:

- Sidebar navigation
- Professional headshot and introduction
- Light and dark mode toggle
- Project statistics cards
- Featured projects
- Technical skills
- Professional links

## 3. Sidebar Navigation

- Dashboard
- Software Development
- Cybersecurity
- Data Science & Machine Learning
- About Me
- Download Resume
- Contact

## 4. Project Statistics

The dashboard will display:

- Total Projects
- Software Development Projects
- Cybersecurity Projects
- Data Science & Machine Learning Projects

Project counts will be calculated dynamically rather than hardcoded.

## 5. Theme Design

The application will use dark mode by default and allow visitors
to switch between light and dark modes.

### Proposed Dark Mode Color Palette

| Element | Color | Hex Code |
|---|---|---|
| Background | Dark Navy | #0F172A |
| Cards | Slate | #1E293B |
| Primary Accent | Blue | #2563EB |
| Secondary Accent | Teal | #0D9488 |
| Primary Text | Off White | #F8FAFC |

## 6. Responsive Design

- Desktop: Persistent sidebar navigation.
- Tablet: Collapsible sidebar navigation.
- Mobile: Collapsible navigation and vertically stacked cards.

## 7. Accessibility

- Provide descriptive alternative text for images.
- Support keyboard navigation.
- Maintain sufficient color contrast in both themes.
- Provide accessible labels for interactive elements.
- Target WCAG 2.2 Level AA compliance.

## 8. Security and Performance Considerations

- Optimize image sizes to improve loading performance.
- Remove unnecessary personal metadata from images.
- Avoid unnecessary third-party dependencies.
- Do not expose sensitive personal information.

## 9. Related Issue

GitHub Issue #5

## 10. Dashboard Wireframe

```mermaid
flowchart TB
    A[Portfolio Dashboard] --> B[Sidebar Navigation]
    A --> C[Main Content]

    B --> D[Dashboard]
    B --> E[Software Development]
    B --> F[Cybersecurity]
    B --> G[Data Science and ML]
    B --> H[About Me]
    B --> I[Download Resume]
    B --> J[Contact]

    C --> K[Header and Theme Toggle]
    C --> L[Professional Headshot and Introduction]
    C --> M[Project Statistics]
    C --> N[Featured Projects]
    C --> O[Technical Skills]
    C --> P[Professional Links]
```
## 11. Visual Design Reference

![Proposed dashboard wireframe](screenshots/dashboard-wireframe.png)

The wireframe illustrates the proposed desktop layout,
navigation, project statistics, featured projects,
and professional introduction.

The project counts and headshot are placeholders
and will be replaced during implementation.