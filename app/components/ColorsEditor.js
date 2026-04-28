'use client';

import { Palette, Plus, X, Wand2 } from 'lucide-react';
import { useState } from 'react';

// Shade generator utilities
function hexToRgb(hex) {
  let r = parseInt(hex.slice(1, 3), 16),
      g = parseInt(hex.slice(3, 5), 16),
      b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}

function rgbToHex(r, g, b) {
  return "#" + [r, g, b].map(x => {
    const hex = Math.round(x).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  }).join('');
}

function mix(color1, color2, weight) {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  const w = weight;
  const w2 = 1 - w;
  return rgbToHex(
    rgb1[0] * w + rgb2[0] * w2,
    rgb1[1] * w + rgb2[1] * w2,
    rgb1[2] * w + rgb2[2] * w2
  );
}

function generatePalette(baseHex) {
  return {
    50: mix(baseHex, '#FFFFFF', 0.1),
    100: mix(baseHex, '#FFFFFF', 0.2),
    200: mix(baseHex, '#FFFFFF', 0.4),
    300: mix(baseHex, '#FFFFFF', 0.6),
    400: mix(baseHex, '#FFFFFF', 0.8),
    500: baseHex,
    600: mix(baseHex, '#000000', 0.8),
    700: mix(baseHex, '#000000', 0.6),
    800: mix(baseHex, '#000000', 0.4),
    900: mix(baseHex, '#000000', 0.2),
  };
}

function ColorSwatch({ label, hex, onChange, onRemove, semantic }) {
  return (
    <div className="swatch">
      <div className="color-input-wrapper">
        <div
          className="swatch-color"
          style={{ backgroundColor: hex }}
        />
        <input
          type="color"
          value={hex}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
        <div>
          <p className="swatch-label" style={{ color: semantic.textPrimary || '#000' }}>{label}</p>
          <p className="swatch-hex">{hex.toUpperCase()}</p>
        </div>
        {onRemove && (
          <button className="remove-btn" onClick={onRemove} title="Remove" style={{ opacity: 1 }}>
            <X size={12} />
          </button>
        )}
      </div>
    </div>
  );
}

function PaletteSection({ title, icon, colors, paletteKey, subKey, tokens, setTokens, semantic, canGenerate = false, exportKey }) {
  const [baseColor, setBaseColor] = useState(colors['500'] || '#6366f1');

  const addShade = () => {
    const existing = Object.keys(colors).map(Number).filter((n) => !isNaN(n));
    let newKey;
    if (existing.length > 0) {
      const maxKey = Math.max(...existing);
      newKey = maxKey < 900 ? maxKey + 100 : maxKey + 50;
      if (colors[newKey] !== undefined) newKey = maxKey + 10;
    } else {
      const name = prompt('Token name (e.g. "accent"):');
      if (!name || colors[name]) return;
      newKey = name;
    }
    updatePalette({ ...colors, [newKey]: '#888888' });
  };

  const updateColor = (stop, hex) => {
    updatePalette({ ...colors, [stop]: hex });
  };

  const removeColor = (stop) => {
    const palette = { ...colors };
    delete palette[stop];
    updatePalette(palette);
  };

  const updatePalette = (newPalette) => {
    const updated = { ...tokens };
    if (subKey) {
      updated.colors.primitive[paletteKey][subKey] = newPalette;
    } else {
      updated.colors.primitive[paletteKey] = newPalette;
    }
    setTokens(updated);
  };

  const handleGenerate = () => {
    const newPalette = generatePalette(baseColor);
    updatePalette(newPalette);
  };

  const toggleExport = () => {
    if (!exportKey) return;
    setTokens({
      ...tokens,
      exportConfig: {
        ...tokens.exportConfig,
        [exportKey]: tokens.exportConfig?.[exportKey] === false ? true : false
      }
    });
  };

  return (
    <section className="section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div className="section-header" style={{ marginBottom: 0, paddingBottom: 0, borderBottom: 'none' }}>
          <h2 className="section-title">
            {icon}
            {title}
          </h2>
        </div>
        {exportKey && (
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={tokens.exportConfig?.[exportKey] !== false} 
              onChange={toggleExport} 
            />
            Include in design.md
          </label>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', gap: 8 }}>
          {canGenerate && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginRight: 16 }}>
              <span style={{ fontSize: 11, color: semantic.textSecondary }}>Base Color:</span>
              <input 
                type="color" 
                value={baseColor} 
                onChange={(e) => setBaseColor(e.target.value)} 
                style={{ width: 24, height: 24, border: 'none', cursor: 'pointer', background: 'transparent' }} 
              />
              <button
                className="btn btn-icon"
                onClick={handleGenerate}
                style={{ backgroundColor: semantic.bgSurface, border: `1px solid ${semantic.border}`, color: semantic.textPrimary, padding: '4px 8px', fontSize: 11 }}
                title="Generate Shades"
              >
                <Wand2 size={12} style={{ marginRight: 4 }} />
                Generate
              </button>
            </div>
          )}
          <button
            className="add-btn"
            onClick={addShade}
            style={{ borderColor: semantic.border, color: semantic.textSecondary || '#666' }}
          >
            <Plus size={14} /> Add Shade
          </button>
        </div>
      </div>

      <div className="swatch-grid">
        {Object.entries(colors).map(([stop, hex]) => (
          <ColorSwatch
            key={stop}
            label={`${title.split(' ')[0]} ${stop}`}
            hex={hex}
            onChange={(val) => updateColor(stop, val)}
            onRemove={Object.keys(colors).length > 1 ? () => removeColor(stop) : null}
            semantic={semantic}
          />
        ))}
      </div>
    </section>
  );
}

export default function ColorsEditor({ tokens, setTokens, semantic }) {
  const toggleSemanticExport = () => {
    setTokens({
      ...tokens,
      exportConfig: {
        ...tokens.exportConfig,
        colors_semantic: tokens.exportConfig?.colors_semantic === false ? true : false
      }
    });
  };

  return (
    <div className="animate-slide-up">
      <PaletteSection
        title="Primary Palette"
        icon={<Palette size={20} />}
        colors={tokens.colors.primitive.primary}
        paletteKey="primary"
        tokens={tokens}
        setTokens={setTokens}
        semantic={semantic}
        canGenerate={true}
        exportKey="colors_primary"
      />

      <PaletteSection
        title="Secondary Palette"
        icon={<Palette size={20} />}
        colors={tokens.colors.primitive.secondary || generatePalette('#9333EA')}
        paletteKey="secondary"
        tokens={tokens}
        setTokens={setTokens}
        semantic={semantic}
        canGenerate={true}
        exportKey="colors_secondary"
      />

      <PaletteSection
        title="Neutral Palette"
        icon={<Palette size={20} />}
        colors={tokens.colors.primitive.neutral}
        paletteKey="neutral"
        tokens={tokens}
        setTokens={setTokens}
        semantic={semantic}
        exportKey="colors_neutral"
      />

      <section className="section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, borderBottom: `1px solid ${semantic.border}`, paddingBottom: 16 }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, color: semantic.textPrimary, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Palette size={20} /> Semantic Colors
          </h2>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={tokens.exportConfig?.colors_semantic !== false} 
              onChange={toggleSemanticExport} 
            />
            Include in design.md
          </label>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <PaletteSection
            title="Success"
            icon={<Palette size={16} />}
            colors={tokens.colors.primitive.semantic.success}
            paletteKey="semantic"
            subKey="success"
            tokens={tokens}
            setTokens={setTokens}
            semantic={semantic}
          />
          <PaletteSection
            title="Warning"
            icon={<Palette size={16} />}
            colors={tokens.colors.primitive.semantic.warning}
            paletteKey="semantic"
            subKey="warning"
            tokens={tokens}
            setTokens={setTokens}
            semantic={semantic}
          />
          <PaletteSection
            title="Danger"
            icon={<Palette size={16} />}
            colors={tokens.colors.primitive.semantic.danger}
            paletteKey="semantic"
            subKey="danger"
            tokens={tokens}
            setTokens={setTokens}
            semantic={semantic}
          />
          <PaletteSection
            title="Info"
            icon={<Palette size={16} />}
            colors={tokens.colors.primitive.semantic.info}
            paletteKey="semantic"
            subKey="info"
            tokens={tokens}
            setTokens={setTokens}
            semantic={semantic}
          />
        </div>
      </section>
    </div>
  );
}
