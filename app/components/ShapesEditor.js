'use client';

import { Square, Boxes, Plus, X } from 'lucide-react';

export default function ShapesEditor({ tokens, setTokens, semantic, theme }) {
  const toggleRadiusExport = () => {
    setTokens({
      ...tokens,
      exportConfig: {
        ...tokens.exportConfig,
        radius: !tokens.exportConfig.radius
      }
    });
  };

  const toggleShadowExport = () => {
    setTokens({
      ...tokens,
      exportConfig: {
        ...tokens.exportConfig,
        shadow: !tokens.exportConfig.shadow
      }
    });
  };

  const updateRadius = (key, val) => {
    setTokens({
      ...tokens,
      radius: { ...tokens.radius, [key]: val },
    });
  };

  const addRadius = () => {
    const name = prompt('Radius token name (e.g. "2xl"):');
    if (!name || tokens.radius[name]) return;
    const value = prompt('Value (e.g. "24px"):');
    if (!value) return;
    setTokens({
      ...tokens,
      radius: { ...tokens.radius, [name]: value },
    });
  };

  const removeRadius = (key) => {
    const radius = { ...tokens.radius };
    delete radius[key];
    setTokens({ ...tokens, radius });
  };

  const updateShadow = (key, val) => {
    setTokens({
      ...tokens,
      shadow: { ...tokens.shadow, [key]: val },
    });
  };

  const addShadow = () => {
    const name = prompt('Shadow token name (e.g. "2xl"):');
    if (!name || tokens.shadow[name]) return;
    const value = prompt('Shadow value (e.g. "0 16px 48px rgba(0,0,0,0.2)"):');
    if (!value) return;
    setTokens({
      ...tokens,
      shadow: { ...tokens.shadow, [name]: value },
    });
  };

  const removeShadow = (key) => {
    const shadow = { ...tokens.shadow };
    delete shadow[key];
    setTokens({ ...tokens, shadow });
  };

  return (
    <div className="animate-slide-up" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
      {/* Radius */}
      <section className="section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 14, color: semantic.textSecondary }}>Radius Settings</h2>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={tokens.exportConfig?.radius !== false} 
              onChange={toggleRadiusExport} 
            />
            Include in design.md
          </label>
        </div>

        <div className="section-header">
          <h2 className="section-title">
            <Square size={20} />
            Radius System
          </h2>
          <button
            className="add-btn"
            onClick={addRadius}
            style={{ borderColor: semantic.border, color: semantic.textSecondary || '#666' }}
          >
            <Plus size={14} /> Add
          </button>
        </div>
        <div className="radius-grid">
          {Object.entries(tokens.radius).map(([name, val]) => (
            <div key={name} className="radius-card">
              <div className="radius-preview-box" style={{ borderRadius: val }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8, padding: '0 4px' }}>
                <div>
                  <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {name}
                  </span>
                  <br />
                  <input
                    className="input-sm input-field"
                    style={{
                      width: 72,
                      marginTop: 4,
                      backgroundColor: semantic.bgSurface,
                      borderColor: semantic.border,
                      color: semantic.textPrimary,
                    }}
                    value={val}
                    onChange={(e) => updateRadius(name, e.target.value)}
                  />
                </div>
                {Object.keys(tokens.radius).length > 1 && (
                  <button className="remove-btn" onClick={() => removeRadius(name)} style={{ opacity: 1 }}>
                    <X size={12} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shadow */}
      <section className="section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 14, color: semantic.textSecondary }}>Shadow Settings</h2>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={tokens.exportConfig?.shadow !== false} 
              onChange={toggleShadowExport} 
            />
            Include in design.md
          </label>
        </div>

        <div className="section-header">
          <h2 className="section-title">
            <Boxes size={20} />
            Shadow System
          </h2>
          <button
            className="add-btn"
            onClick={addShadow}
            style={{ borderColor: semantic.border, color: semantic.textSecondary || '#666' }}
          >
            <Plus size={14} /> Add
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {Object.entries(tokens.shadow).map(([name, val]) => (
            <div key={name} style={{ padding: 16, backgroundColor: theme === 'dark' ? '#0F172A' : '#F1F5F9', borderRadius: 12 }}>
              <div
                className="shadow-card"
                style={{
                  boxShadow: val,
                  backgroundColor: semantic.bgSurface,
                  border: theme === 'dark' ? `1px solid ${semantic.border}` : 'none',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>
                      Shadow {name.toUpperCase()}
                    </h4>
                    <input
                      className="input-sm input-field"
                      style={{
                        width: '100%',
                        maxWidth: 280,
                        backgroundColor: semantic.bgDefault,
                        borderColor: semantic.border,
                        color: semantic.textPrimary,
                      }}
                      value={val}
                      onChange={(e) => updateShadow(name, e.target.value)}
                    />
                  </div>
                  {Object.keys(tokens.shadow).length > 1 && (
                    <button className="remove-btn" onClick={() => removeShadow(name)} style={{ opacity: 1 }}>
                      <X size={12} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
