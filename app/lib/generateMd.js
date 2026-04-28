export function getSemanticTokens(tokens, theme) {
  return tokens.colors.semantic[theme] || tokens.colors.semantic.light;
}

export function generateDesignMd(tokens, theme) {
  const exportConfig = tokens.exportConfig || {};
  const includePrimary = exportConfig.colors_primary !== false;
  const includeSecondary = exportConfig.colors_secondary !== false;
  const includeNeutral = exportConfig.colors_neutral !== false;
  const includeSemantic = exportConfig.colors_semantic !== false;
  const includeTypography = exportConfig.typography !== false;
  const includeSpacing = exportConfig.spacing !== false;
  const includeRadius = exportConfig.radius !== false;
  const includeShadow = exportConfig.shadow !== false;
  const includeMotion = exportConfig.motion !== false;
  const includeZIndex = exportConfig.zIndex !== false;

  const hasAnyColors = includePrimary || includeSecondary || includeNeutral || includeSemantic;

  // Read tokens
  const p = tokens.colors.primitive.primary;
  const secondary = tokens.colors.primitive.secondary || {};
  const n = tokens.colors.primitive.neutral;
  const s = tokens.colors.primitive.semantic;
  
  // Format palettes
  const primaryPalette = Object.entries(p).map(([k,v]) => `Primary-${k}: ${v.toUpperCase()}`).join('\n');
  const secondaryPalette = Object.entries(secondary).map(([k,v]) => `Secondary-${k}: ${v.toUpperCase()}`).join('\n');
  const neutralPalette = Object.entries(n).map(([k,v]) => `Neutral-${k}: ${v.toUpperCase()}`).join('\n');
  
  // CSS block
  const cssPrimary = Object.entries(p).map(([k,v]) => `  --color-primary-${k}: ${v};`).join('\n');
  const cssSecondary = Object.entries(secondary).map(([k,v]) => `  --color-secondary-${k}: ${v};`).join('\n');
  const cssNeutral = Object.entries(n).map(([k,v]) => `  --color-neutral-${k}: ${v};`).join('\n');
  const cssSuccess = Object.entries(s.success).map(([k,v]) => `  --color-success-${k}: ${v};`).join('\n');
  const cssWarning = Object.entries(s.warning).map(([k,v]) => `  --color-warning-${k}: ${v};`).join('\n');
  const cssDanger = Object.entries(s.danger).map(([k,v]) => `  --color-danger-${k}: ${v};`).join('\n');
  const cssInfo = Object.entries(s.info).map(([k,v]) => `  --color-info-${k}: ${v};`).join('\n');
  
  const cssLightSemantics = Object.entries(tokens.colors.semantic.light).map(([k,v]) => `  --color-${k.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)}: ${v};`).join('\n');
  const cssDarkSemantics = Object.entries(tokens.colors.semantic.dark).map(([k,v]) => `    --color-${k.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)}: ${v};`).join('\n');

  const cssTypography = `${Object.entries(tokens.typography.fontFamilies || {}).map(([k,v]) => `  --font-${k}: ${v};`).join('\n')}

${Object.entries(tokens.typography.size).map(([k,v]) => `  --text-${k}: ${v};`).join('\n')}

${Object.entries(tokens.typography.weight).map(([k,v]) => `  --font-weight-${k}: ${v};`).join('\n')}

${Object.entries(tokens.typography.leading).map(([k,v]) => `  --leading-${k}: ${v};`).join('\n')}`;

  const cssSpacing = Object.entries(tokens.spacing).map(([k,v]) => `  --space-${k}: ${v};`).join('\n');
  const cssRadius = Object.entries(tokens.radius).map(([k,v]) => `  --radius-${k}: ${v};`).join('\n');
  const cssShadow = Object.entries(tokens.shadow).map(([k,v]) => `  --shadow-${k}: ${v};`).join('\n');
  
  const cssMotion = `  /* Durations */\n${Object.entries(tokens.motion.duration || {}).map(([k,v]) => `  --duration-${k}: ${v};`).join('\n')}
  /* Easings */\n${Object.entries(tokens.motion.easing || {}).map(([k,v]) => `  --ease-${k}: ${v};`).join('\n')}`;

  const cssZIndex = Object.entries(tokens.zIndex).map(([k,v]) => `  --z-${k}: ${v};`).join('\n');

  let md = `# Design System Specification

> Comprehensive design token documentation for building consistent, accessible, and scalable product experiences.

---

## Design Philosophy

| Principle | Description |
|-----------|-------------|
| **Clarity** | Every element serves a purpose. Complexity is never decorative. |
| **Consistency**| The same action produces the same appearance across all platforms. |
| **Accessibility**| Design is open to everyone. WCAG 2.1 AA standard is the minimum. |
| **Speed** | The system respects user time. Perceived performance is as critical as actual performance. |
| **Scalability**| Designed for tomorrow. A token-based system is mandatory. |

---

`;

  if (hasAnyColors) {
    md += `## Colors

The color system consists of primitive palettes and semantic tokens mapped to distinct UI roles.

---

`;
    if (includePrimary) {
      md += `### Primary Palette
\`\`\`
${primaryPalette}
\`\`\`
`;
    }

    if (includeSecondary) {
      md += `### Secondary Palette
\`\`\`
${secondaryPalette}
\`\`\`
`;
    }

    if (includeNeutral) {
      md += `### Neutral Palette
\`\`\`
${neutralPalette}
\`\`\`
`;
    }

    if (includeSemantic) {
      md += `### Semantic Colors
\`\`\`
Success
${Object.entries(s.success).map(([k,v]) => `Success-${k}: ${v.toUpperCase()}`).join('\n')}

Warning
${Object.entries(s.warning).map(([k,v]) => `Warning-${k}: ${v.toUpperCase()}`).join('\n')}

Danger
${Object.entries(s.danger).map(([k,v]) => `Danger-${k}: ${v.toUpperCase()}`).join('\n')}

Info
${Object.entries(s.info).map(([k,v]) => `Info-${k}: ${v.toUpperCase()}`).join('\n')}
\`\`\`
`;
    }

    md += `### Usage Guidelines

\`\`\`
✅ DO
- Ensure text-to-background contrast ratio is at least 4.5:1 (small text) and 3:1 (large text).
- Use icons or text alongside color to communicate critical states.

❌ DON'T
- Place white text on light shades (e.g., Primary-300) due to poor contrast.
- Use semantic colors for decorative purposes.
- Stray from the defined brand palettes.
\`\`\`

---

`;
  }

  if (includeTypography) {
    md += `## Typography

### Font Families
\`\`\`
${Object.entries(tokens.typography.fontFamilies).map(([k,v]) => `${k.charAt(0).toUpperCase() + k.slice(1)}: ${v}`).join('\n')}
\`\`\`

### Type Scale
| Token | Size | Line Height | Weight |
|-------|------|-------------|--------|
| \`text-xs\` | ${tokens.typography.size.xs} | 1.5 | 400 |
| \`text-sm\` | ${tokens.typography.size.sm} | 1.5 | 400 |
| \`text-base\` | ${tokens.typography.size.base} | 1.6 | 400 |
| \`text-md\` | ${tokens.typography.size.md} | 1.6 | 400 |
| \`text-lg\` | ${tokens.typography.size.lg} | 1.4 | 500 |
| \`text-xl\` | ${tokens.typography.size.xl} | 1.3 | 600 |
| \`text-2xl\` | ${tokens.typography.size['2xl']} | 1.25 | 700 |
| \`text-3xl\` | ${tokens.typography.size['3xl']} | 1.2 | 700 |
| \`text-4xl\` | ${tokens.typography.size['4xl']} | 1.1 | 800 |
| \`text-5xl\` | ${tokens.typography.size['5xl']} | 1.05 | 800 |

---

`;
  }

  if (includeSpacing) {
    md += `## Spacing & Layout

\`\`\`css
:root {
${cssSpacing}
}
\`\`\`

---

`;
  }

  if (includeShadow) {
    md += `## Shadows & Elevation

\`\`\`css
:root {
${cssShadow}
}
\`\`\`

---

`;
  }

  if (includeRadius) {
    md += `## Border Radius

\`\`\`css
:root {
${cssRadius}
}
\`\`\`

---

`;
  }

  if (includeMotion) {
    md += `## Animation & Transitions

\`\`\`css
:root {
${cssMotion}
}
\`\`\`

---

`;
  }

  if (hasAnyColors) {
    md += `## Dark Mode

\`\`\`css
@media (prefers-color-scheme: dark) {
  :root {
${cssDarkSemantics}
  }
}
\`\`\`

---

`;
  }

  md += `## Token Reference

\`\`\`css
/* =============================================
   DESIGN SYSTEM — GLOBAL TOKENS
   ============================================= */

:root {
`;

  if (hasAnyColors) {
    md += `  /* === COLORS === */\n`;
    if (includePrimary) md += `${cssPrimary}\n\n`;
    if (includeSecondary) md += `${cssSecondary}\n\n`;
    if (includeNeutral) md += `${cssNeutral}\n\n`;
    if (includeSemantic) {
      md += `${cssSuccess}
${cssWarning}
${cssDanger}
${cssInfo}\n\n`;
    }
    md += `  /* Semantic */\n${cssLightSemantics}\n\n`;
  }

  if (includeTypography) {
    md += `  /* === TYPOGRAPHY === */
${cssTypography}

`;
  }

  if (includeSpacing) {
    md += `  /* === SPACING === */
${cssSpacing}

`;
  }

  if (includeRadius) {
    md += `  /* === RADIUS === */
${cssRadius}

`;
  }

  if (includeShadow) {
    md += `  /* === SHADOWS === */
${cssShadow}

`;
  }

  if (includeMotion) {
    md += `  /* === ANIMATION === */
${cssMotion}

`;
  }

  if (includeZIndex) {
    md += `  /* === Z-INDEX === */
${cssZIndex}

`;
  }

  md += `}
\`\`\`
`;

  return md;
}
