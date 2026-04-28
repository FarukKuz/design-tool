'use client';

import { Activity, Layers, Plus, X } from 'lucide-react';
import { useState } from 'react';

function MotionDemoButton({ duration, easing }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);

  return (
    <button
      className="motion-btn"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setIsActive(false); }}
      onMouseDown={() => setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
      style={{
        backgroundColor: '#6366f1',
        color: 'white',
        transition: `all ${duration} ${easing}`,
        transform: isActive ? 'scale(0.85) translateY(4px)' : (isHovered ? 'scale(1.05) translateY(-2px)' : 'scale(1) translateY(0)'),
        boxShadow: isHovered && !isActive ? '0 10px 25px -5px rgba(99, 102, 241, 0.5)' : '0 4px 6px -1px rgba(99, 102, 241, 0.2)',
      }}
    >
      Hover & Click Me
    </button>
  );
}

export default function MotionEditor({ tokens, setTokens, semantic }) {
  const toggleMotionExport = () => {
    setTokens({
      ...tokens,
      exportConfig: {
        ...tokens.exportConfig,
        motion: !tokens.exportConfig.motion
      }
    });
  };

  const toggleZIndexExport = () => {
    setTokens({
      ...tokens,
      exportConfig: {
        ...tokens.exportConfig,
        zIndex: !tokens.exportConfig.zIndex
      }
    });
  };

  const updateDuration = (key, val) => {
    setTokens({
      ...tokens,
      motion: { 
        ...tokens.motion, 
        duration: { ...tokens.motion.duration, [key]: val } 
      },
    });
  };

  const addDuration = () => {
    const name = prompt('Duration name (e.g. "glacial"):');
    if (!name || tokens.motion.duration[name]) return;
    const value = prompt('Duration (e.g. "600ms"):');
    if (!value) return;
    setTokens({
      ...tokens,
      motion: { 
        ...tokens.motion, 
        duration: { ...tokens.motion.duration, [name]: value } 
      },
    });
  };

  const removeDuration = (key) => {
    const duration = { ...tokens.motion.duration };
    delete duration[key];
    setTokens({ 
      ...tokens, 
      motion: { ...tokens.motion, duration } 
    });
  };

  const updateEasing = (key, val) => {
    setTokens({
      ...tokens,
      motion: { 
        ...tokens.motion, 
        easing: { ...tokens.motion.easing, [key]: val } 
      },
    });
  };

  const addEasing = () => {
    const name = prompt('Easing name (e.g. "custom"):');
    if (!name || tokens.motion.easing[name]) return;
    const value = prompt('Easing value (e.g. "cubic-bezier(...)"):');
    if (!value) return;
    setTokens({
      ...tokens,
      motion: { 
        ...tokens.motion, 
        easing: { ...tokens.motion.easing, [name]: value } 
      },
    });
  };

  const removeEasing = (key) => {
    const easing = { ...tokens.motion.easing };
    delete easing[key];
    setTokens({ 
      ...tokens, 
      motion: { ...tokens.motion, easing } 
    });
  };

  const updateZIndex = (key, val) => {
    setTokens({
      ...tokens,
      zIndex: { ...tokens.zIndex, [key]: val },
    });
  };

  const addZIndex = () => {
    const name = prompt('Z-index name (e.g. "overlay"):');
    if (!name || tokens.zIndex[name]) return;
    const value = prompt('Value (e.g. "1050"):');
    if (!value) return;
    setTokens({
      ...tokens,
      zIndex: { ...tokens.zIndex, [name]: value },
    });
  };

  const removeZIndex = (key) => {
    const zIndex = { ...tokens.zIndex };
    delete zIndex[key];
    setTokens({ ...tokens, zIndex });
  };

  return (
    <div className="animate-slide-up" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 40 }}>
      {/* Motion */}
      <section className="section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 14, color: semantic.textSecondary }}>Motion Settings</h2>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={tokens.exportConfig?.motion !== false} 
              onChange={toggleMotionExport} 
            />
            Include in design.md
          </label>
        </div>

        <div className="section-header">
          <h2 className="section-title">
            <Activity size={20} />
            Durations
          </h2>
          <button
            className="add-btn"
            onClick={addDuration}
            style={{ borderColor: semantic.border, color: semantic.textSecondary || '#666' }}
          >
            <Plus size={14} /> Add
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 16, marginBottom: 32 }}>
          {Object.entries(tokens.motion.duration || {}).map(([name, val]) => (
            <div
              key={name}
              className="motion-demo"
              style={{ borderColor: semantic.border }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', opacity: 0.5 }}>
                  {name}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <input
                    className="input-sm input-field"
                    style={{
                      width: 120,
                      textAlign: 'center',
                      backgroundColor: semantic.bgSurface,
                      borderColor: semantic.border,
                      color: semantic.textPrimary,
                    }}
                    value={val}
                    onChange={(e) => updateDuration(name, e.target.value)}
                  />
                  {Object.keys(tokens.motion.duration).length > 1 && (
                    <button className="remove-btn" onClick={() => removeDuration(name)} style={{ opacity: 1 }}>
                      <X size={12} />
                    </button>
                  )}
                </div>
              </div>
              <MotionDemoButton duration={val} easing={tokens.motion.easing?.smooth || 'ease'} />
            </div>
          ))}
        </div>

        <div className="section-header">
          <h2 className="section-title">
            <Activity size={20} />
            Easings
          </h2>
          <button
            className="add-btn"
            onClick={addEasing}
            style={{ borderColor: semantic.border, color: semantic.textSecondary || '#666' }}
          >
            <Plus size={14} /> Add
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 16 }}>
          {Object.entries(tokens.motion.easing || {}).map(([name, val]) => (
            <div
              key={name}
              className="motion-demo"
              style={{ borderColor: semantic.border }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', opacity: 0.5 }}>
                  {name}
                </span>
                {Object.keys(tokens.motion.easing).length > 1 && (
                  <button className="remove-btn" onClick={() => removeEasing(name)} style={{ opacity: 1 }}>
                    <X size={12} />
                  </button>
                )}
              </div>
              <input
                className="input-sm input-field"
                style={{
                  width: '100%',
                  textAlign: 'center',
                  backgroundColor: semantic.bgSurface,
                  borderColor: semantic.border,
                  color: semantic.textPrimary,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11
                }}
                value={val}
                onChange={(e) => updateEasing(name, e.target.value)}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Z-Index */}
      <section className="section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 14, color: semantic.textSecondary }}>Z-Index Settings</h2>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={tokens.exportConfig?.zIndex !== false} 
              onChange={toggleZIndexExport} 
            />
            Include in design.md
          </label>
        </div>

        <div className="section-header">
          <h2 className="section-title">
            <Layers size={20} />
            Z-Index Scale
          </h2>
          <button
            className="add-btn"
            onClick={addZIndex}
            style={{ borderColor: semantic.border, color: semantic.textSecondary || '#666' }}
          >
            <Plus size={14} /> Add
          </button>
        </div>
        <div
          style={{
            position: 'relative',
            height: 300,
            borderRadius: 20,
            border: `2px dashed ${semantic.border}`,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 0.06,
            }}
          >
            <Layers size={160} />
          </div>

          {Object.entries(tokens.zIndex).map(([name, val], i, arr) => {
            const total = arr.length;
            const offset = i * 28;
            const zVal = parseInt(val) || 0;
            const hue = (i * 40 + 240) % 360;
            return (
              <div
                key={name}
                className="z-layer"
                style={{
                  top: 20 + offset,
                  left: 20 + offset,
                  zIndex: zVal,
                  backgroundColor: `hsl(${hue}, 70%, ${i === total - 1 ? '50%' : '95%'})`,
                  color: i === total - 1 ? 'white' : '#333',
                  border: i === total - 1 ? 'none' : `1px solid hsl(${hue}, 50%, 80%)`,
                  minWidth: 140,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                  <div>
                    <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', opacity: 0.7 }}>
                      {name}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                      <span style={{ fontWeight: 700, fontSize: 13 }}>Z:</span>
                      <input
                        className="input-sm input-field"
                        style={{
                          width: 60,
                          padding: '2px 6px',
                          backgroundColor: 'rgba(255,255,255,0.3)',
                          borderColor: 'rgba(0,0,0,0.1)',
                          color: 'inherit',
                          fontSize: 12,
                        }}
                        value={val}
                        onChange={(e) => updateZIndex(name, e.target.value)}
                      />
                    </div>
                  </div>
                  {Object.keys(tokens.zIndex).length > 1 && (
                    <button
                      className="remove-btn"
                      onClick={() => removeZIndex(name)}
                      style={{ opacity: 1, background: 'rgba(239,68,68,0.2)' }}
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
