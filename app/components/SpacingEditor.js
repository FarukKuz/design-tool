'use client';

import { Grid, Plus, X, Minus } from 'lucide-react';

export default function SpacingEditor({ tokens, setTokens, semantic }) {
  const toggleExport = () => {
    setTokens({
      ...tokens,
      exportConfig: {
        ...tokens.exportConfig,
        spacing: !tokens.exportConfig.spacing
      }
    });
  };

  const updateSpacing = (key, val) => {
    setTokens({
      ...tokens,
      spacing: { ...tokens.spacing, [key]: val },
    });
  };

  const incrementSpacing = (key, val, amount) => {
    let num = parseFloat(val);
    if (isNaN(num)) return;
    
    if (val.includes('rem')) {
      num += amount * 0.125;
      updateSpacing(key, `${Math.max(0, num)}rem`);
    } else if (val.includes('px')) {
      num += amount * 2;
      updateSpacing(key, `${Math.max(0, num)}px`);
    } else {
      num += amount;
      updateSpacing(key, `${Math.max(0, num)}`);
    }
  };

  const addSpacing = () => {
    const existing = Object.keys(tokens.spacing).map(Number).filter(n => !isNaN(n));
    const next = existing.length > 0 ? Math.max(...existing) + 1 : 0;
    const lastVal = existing.length > 0 ? tokens.spacing[Math.max(...existing)] : '4rem';
    
    let nextVal = '5rem';
    if (lastVal.includes('rem')) {
      nextVal = `${parseFloat(lastVal) + 1}rem`;
    } else if (lastVal.includes('px')) {
      nextVal = `${parseInt(lastVal) + 16}px`;
    }
    
    setTokens({
      ...tokens,
      spacing: { ...tokens.spacing, [next]: nextVal },
    });
  };

  const removeSpacing = (key) => {
    const spacing = { ...tokens.spacing };
    delete spacing[key];
    setTokens({ ...tokens, spacing });
  };

  return (
    <div className="animate-slide-up">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontSize: 14, color: semantic.textSecondary }}>Spacing Settings</h2>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
          <input 
            type="checkbox" 
            checked={tokens.exportConfig?.spacing !== false} 
            onChange={toggleExport} 
          />
          Include in design.md
        </label>
      </div>

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">
            <Grid size={20} />
            Spacing System
          </h2>
          <button
            className="add-btn"
            onClick={addSpacing}
            style={{ borderColor: semantic.border, color: semantic.textSecondary || '#666' }}
          >
            <Plus size={14} /> Add Level
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {Object.entries(tokens.spacing).map(([level, val]) => {
            return (
              <div
                key={level}
                className="token-row"
                style={{ borderColor: semantic.border, display: 'flex', padding: '8px 0' }}
              >
                <span className="token-name" style={{ width: 120 }}>--space-{level}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <button 
                    className="btn btn-icon"
                    onClick={() => incrementSpacing(level, val, -1)}
                    style={{ backgroundColor: semantic.bgSurface, border: `1px solid ${semantic.border}`, padding: 4 }}
                  >
                    <Minus size={14} />
                  </button>
                  <input
                    className="input-sm input-field"
                    style={{
                      width: 80,
                      textAlign: 'center',
                      backgroundColor: semantic.bgSurface,
                      borderColor: semantic.border,
                      color: semantic.textPrimary,
                    }}
                    value={val}
                    onChange={(e) => updateSpacing(level, e.target.value)}
                  />
                  <button 
                    className="btn btn-icon"
                    onClick={() => incrementSpacing(level, val, 1)}
                    style={{ backgroundColor: semantic.bgSurface, border: `1px solid ${semantic.border}`, padding: 4 }}
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <div style={{ flex: 1 }}></div>
                {Object.keys(tokens.spacing).length > 1 && (
                  <button className="remove-btn" onClick={() => removeSpacing(level)} style={{ opacity: 1, justifySelf: 'flex-end' }}>
                    <X size={12} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Visual Preview */}
      <section className="section">
        <h2 className="section-title" style={{ marginBottom: 16 }}>Spacing Simulator</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, padding: 24, backgroundColor: semantic.bgSurface, border: `1px solid ${semantic.border}`, borderRadius: 12 }}>
          {Object.entries(tokens.spacing).map(([level, val]) => (
            <div key={level} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 80, fontSize: 12, opacity: 0.7, color: semantic.textPrimary }}>--space-{level}</div>
              <div style={{ 
                backgroundColor: 'rgba(99, 102, 241, 0.1)', 
                border: '1px dashed #6366f1',
                padding: val,
                display: 'inline-block',
                borderRadius: 4
              }}>
                <div style={{ backgroundColor: '#6366f1', color: 'white', fontSize: 10, padding: '4px 8px', borderRadius: 4, whiteSpace: 'nowrap' }}>
                  {val} Padding
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
