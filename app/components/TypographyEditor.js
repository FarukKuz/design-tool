'use client';

import { Type, Plus, X } from 'lucide-react';

export default function TypographyEditor({ tokens, setTokens, semantic }) {
  const updateFontFamily = (key, val) => {
    setTokens({
      ...tokens,
      typography: { 
        ...tokens.typography, 
        // Overwrite the entire fontFamilies object to clean up old display/body/mono keys
        fontFamilies: { [key]: val } 
      },
    });
  };

  const updateSize = (key, val) => {
    setTokens({
      ...tokens,
      typography: {
        ...tokens.typography,
        size: { ...tokens.typography.size, [key]: val },
      },
    });
  };

  const addSize = () => {
    const name = prompt('Token name (e.g. "6xl"):');
    if (!name || tokens.typography.size[name]) return;
    const value = prompt('Value (e.g. "4rem"):');
    if (!value) return;
    setTokens({
      ...tokens,
      typography: {
        ...tokens.typography,
        size: { ...tokens.typography.size, [name]: value },
      },
    });
  };

  const removeSize = (key) => {
    const sizes = { ...tokens.typography.size };
    delete sizes[key];
    setTokens({
      ...tokens,
      typography: { ...tokens.typography, size: sizes },
    });
  };

  const updateWeight = (key, val) => {
    setTokens({
      ...tokens,
      typography: {
        ...tokens.typography,
        weight: { ...tokens.typography.weight, [key]: val },
      },
    });
  };

  const addWeight = () => {
    const name = prompt('Weight name (e.g. "black"):');
    if (!name || tokens.typography.weight[name]) return;
    const value = prompt('Value (e.g. "900"):');
    if (!value) return;
    setTokens({
      ...tokens,
      typography: {
        ...tokens.typography,
        weight: { ...tokens.typography.weight, [name]: value },
      },
    });
  };

  const removeWeight = (key) => {
    const weights = { ...tokens.typography.weight };
    delete weights[key];
    setTokens({
      ...tokens,
      typography: { ...tokens.typography, weight: weights },
    });
  };

  const updateLeading = (key, val) => {
    setTokens({
      ...tokens,
      typography: {
        ...tokens.typography,
        leading: { ...tokens.typography.leading, [key]: val },
      },
    });
  };

  const addLeading = () => {
    const name = prompt('Line-height name (e.g. "loose"):');
    if (!name || tokens.typography.leading[name]) return;
    const value = prompt('Value (e.g. "2.0"):');
    if (!value) return;
    setTokens({
      ...tokens,
      typography: {
        ...tokens.typography,
        leading: { ...tokens.typography.leading, [name]: value },
      },
    });
  };

  const removeLeading = (key) => {
    const leading = { ...tokens.typography.leading };
    delete leading[key];
    setTokens({
      ...tokens,
      typography: { ...tokens.typography, leading: leading },
    });
  };

  const toggleExport = () => {
    setTokens({
      ...tokens,
      exportConfig: {
        ...tokens.exportConfig,
        typography: !tokens.exportConfig.typography
      }
    });
  };

  const commonFonts = [
    "'Inter', sans-serif",
    "'Roboto', sans-serif",
    "'Plus Jakarta Sans', sans-serif",
    "'Outfit', sans-serif",
    "'JetBrains Mono', monospace",
    "system-ui, sans-serif"
  ];

  return (
    <div className="animate-slide-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 14, color: semantic.textSecondary }}>Typography Settings</h2>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
          <input 
            type="checkbox" 
            checked={tokens.exportConfig?.typography !== false} 
            onChange={toggleExport} 
          />
          Include in design.md
        </label>
      </div>

      {/* Font Family */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">
            <Type size={20} />
            Font Families
          </h2>
        </div>
        
        {(() => {
          // Determine the font value to use, preferring 'primary', fallback to 'body' if state is stale
          const fontKey = 'primary';
          const fontValue = tokens.typography.fontFamilies.primary || tokens.typography.fontFamilies.body || "'Inter', sans-serif";
          
          // Extract font name for Google Fonts
          const fontNameMatch = fontValue.match(/'([^']+)'/);
          const fontName = fontNameMatch ? fontNameMatch[1] : null;
          const googleFontsUrl = fontName && commonFonts.includes(`'${fontName}', sans-serif`) || commonFonts.includes(`'${fontName}', monospace`) || fontName === 'Plus Jakarta Sans' || fontName === 'Inter' || fontName === 'Roboto' || fontName === 'Outfit' || fontName === 'JetBrains Mono'
            ? `https://fonts.googleapis.com/css2?family=${fontName.replace(/ /g, '+')}:wght@400;500;600;700&display=swap`
            : null;

          return (
            <div style={{ marginBottom: 24 }}>
              {googleFontsUrl && <link href={googleFontsUrl} rel="stylesheet" />}
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 16 }}>
                <select
                  className="input-field"
                  style={{
                    flex: 1,
                    maxWidth: 200,
                    backgroundColor: semantic.bgSurface,
                    borderColor: semantic.border,
                    color: semantic.textPrimary,
                  }}
                  value={commonFonts.includes(fontValue) ? fontValue : 'custom'}
                  onChange={(e) => {
                    if (e.target.value !== 'custom') {
                      updateFontFamily(fontKey, e.target.value);
                    }
                  }}
                >
                  {commonFonts.map(f => <option key={f} value={f}>{f}</option>)}
                  <option value="custom">Custom...</option>
                </select>
                <input
                  className="input-field"
                  style={{
                    flex: 2,
                    maxWidth: 300,
                    backgroundColor: semantic.bgSurface,
                    borderColor: semantic.border,
                    color: semantic.textPrimary,
                  }}
                  value={fontValue}
                  onChange={(e) => updateFontFamily(fontKey, e.target.value)}
                  placeholder="Custom font family..."
                />
              </div>
              <div style={{ 
                padding: '24px', 
                backgroundColor: semantic.bgDefault, 
                borderRadius: 12, 
                border: `1px solid ${semantic.border}`,
                fontFamily: fontValue
              }}>
                <h3 style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1.2, marginBottom: '16px' }}>
                  Aesthetics Meet Function
                </h3>
                <p style={{ fontSize: '1rem', lineHeight: 1.6, opacity: 0.8, maxWidth: '600px' }}>
                  A design system is not just a collection of UI components; it is a shared language. 
                  This primary font will be used across all interfaces to ensure a consistent and 
                  professional typography experience. The quick brown fox jumps over the lazy dog.
                </p>
              </div>
            </div>
          );
        })()}
      </section>

      {/* Size Scale */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">
            <Type size={20} />
            Size Scale
          </h2>
          <button
            className="add-btn"
            onClick={addSize}
            style={{ borderColor: semantic.border, color: semantic.textSecondary || '#666' }}
          >
            <Plus size={14} /> Add Size
          </button>
        </div>
        <div>
          {Object.entries(tokens.typography.size).map(([name, size]) => (
            <div
              key={name}
              className="typo-row"
              style={{ borderColor: semantic.border }}
            >
              <div className="typo-meta">
                <span className="token-name">--text-{name}</span>
                <input
                  className="input-sm input-field"
                  style={{
                    width: 80,
                    marginTop: 4,
                    backgroundColor: semantic.bgSurface,
                    borderColor: semantic.border,
                    color: semantic.textPrimary,
                  }}
                  value={size}
                  onChange={(e) => updateSize(name, e.target.value)}
                />
              </div>
              <p className="typo-sample" style={{ fontSize: size, fontFamily: tokens.typography.fontFamilies.primary || tokens.typography.fontFamilies.body || "'Inter', sans-serif" }}>
                The quick brown fox jumps over the lazy dog
              </p>
              {Object.keys(tokens.typography.size).length > 1 && (
                <button className="remove-btn" onClick={() => removeSize(name)} style={{ opacity: 1 }}>
                  <X size={12} />
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Weights & Line Heights */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
        {/* Weights */}
        <section className="section">
          <div className="section-header">
            <h3 className="section-title" style={{ fontSize: 15 }}>Font Weights</h3>
            <button
              className="add-btn"
              onClick={addWeight}
              style={{ borderColor: semantic.border, color: semantic.textSecondary || '#666' }}
            >
              <Plus size={14} /> Add
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {Object.entries(tokens.typography.weight).map(([name, val]) => (
              <div
                key={name}
                className="weight-card"
                style={{ borderColor: semantic.border }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{name}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <input
                    className="input-sm input-field"
                    style={{
                      width: 60,
                      textAlign: 'center',
                      backgroundColor: semantic.bgSurface,
                      borderColor: semantic.border,
                      color: semantic.textPrimary,
                    }}
                    value={val}
                    onChange={(e) => updateWeight(name, e.target.value)}
                  />
                  <span style={{ fontWeight: val, fontSize: 16, minWidth: 120 }}>Design System</span>
                  {Object.keys(tokens.typography.weight).length > 1 && (
                    <button className="remove-btn" onClick={() => removeWeight(name)} style={{ opacity: 1 }}>
                      <X size={12} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Line Heights */}
        <section className="section">
          <div className="section-header">
            <h3 className="section-title" style={{ fontSize: 15 }}>Line Heights</h3>
            <button
              className="add-btn"
              onClick={addLeading}
              style={{ borderColor: semantic.border, color: semantic.textSecondary || '#666' }}
            >
              <Plus size={14} /> Add
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {Object.entries(tokens.typography.leading).map(([name, val]) => (
              <div
                key={name}
                style={{
                  padding: 16,
                  borderRadius: 12,
                  border: `1px solid ${semantic.border}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 10, opacity: 0.4, textTransform: 'uppercase', fontWeight: 700 }}>
                    {name}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <input
                      className="input-sm input-field"
                      style={{
                        width: 60,
                        textAlign: 'center',
                        backgroundColor: semantic.bgSurface,
                        borderColor: semantic.border,
                        color: semantic.textPrimary,
                      }}
                      value={val}
                      onChange={(e) => updateLeading(name, e.target.value)}
                    />
                    {Object.keys(tokens.typography.leading).length > 1 && (
                      <button className="remove-btn" onClick={() => removeLeading(name)} style={{ opacity: 1 }}>
                        <X size={12} />
                      </button>
                    )}
                  </div>
                </div>
                <p style={{ fontSize: 13, lineHeight: val }}>
                  This paragraph demonstrates the "{name}" line height setting for evaluating readability and rhythm across different content densities.
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
