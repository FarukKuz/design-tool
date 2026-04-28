'use client';

import { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import {
  Sun, Moon, Palette, Type, Grid,
  Boxes, Activity, RotateCcw,
  SidebarClose, SidebarOpen
} from 'lucide-react';
import { DEFAULT_TOKENS } from './lib/defaultTokens';
import { generateDesignMd, getSemanticTokens } from './lib/generateMd';
import ColorsEditor from './components/ColorsEditor';
import TypographyEditor from './components/TypographyEditor';
import SpacingEditor from './components/SpacingEditor';
import ShapesEditor from './components/ShapesEditor';
import MotionEditor from './components/MotionEditor';
import PreviewPanel from './components/PreviewPanel';

const TABS = [
  { id: 'colors', label: 'Colors', icon: Palette },
  { id: 'typography', label: 'Typography', icon: Type },
  { id: 'spacing', label: 'Spacing', icon: Grid },
  { id: 'shapes', label: 'Shapes', icon: Boxes },
  { id: 'motion', label: 'Motion', icon: Activity },
];

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export default function DesignTokenManager() {
  const [tokens, setTokens] = useState(() => deepClone(DEFAULT_TOKENS));
  const [theme, setTheme] = useState('light');
  const [activeTab, setActiveTab] = useState('colors');
  const [isMarkdownOpen, setIsMarkdownOpen] = useState(true);
  const [markdownWidth, setMarkdownWidth] = useState(500); // initial width
  const isResizing = useRef(false);

  // getSemanticTokens in generateMd.js now just returns tokens.colors.semantic[theme]
  const semantic = useMemo(() => getSemanticTokens(tokens, theme), [tokens, theme]);
  const markdown = useMemo(() => generateDesignMd(tokens, theme), [tokens, theme]);

  const handleReset = useCallback(() => {
    if (window.confirm('All customizations will be reset to defaults. Continue?')) {
      setTokens(deepClone(DEFAULT_TOKENS));
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing.current) return;
      // Calculate width from the right side
      const newWidth = document.body.clientWidth - e.clientX;
      if (newWidth > 300 && newWidth < document.body.clientWidth - 300) {
        setMarkdownWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      isResizing.current = false;
      document.body.style.cursor = 'default';
      document.body.style.userSelect = 'auto';
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const handleMouseDown = () => {
    isResizing.current = true;
    document.body.style.cursor = 'ew-resize';
    document.body.style.userSelect = 'none';
  };

  const renderEditor = () => {
    switch (activeTab) {
      case 'colors':
        return <ColorsEditor tokens={tokens} setTokens={setTokens} semantic={semantic} theme={theme} />;
      case 'typography':
        return <TypographyEditor tokens={tokens} setTokens={setTokens} semantic={semantic} />;
      case 'spacing':
        return <SpacingEditor tokens={tokens} setTokens={setTokens} semantic={semantic} />;
      case 'shapes':
        return <ShapesEditor tokens={tokens} setTokens={setTokens} semantic={semantic} theme={theme} />;
      case 'motion':
        return <MotionEditor tokens={tokens} setTokens={setTokens} semantic={semantic} />;
      default:
        return null;
    }
  };

  return (
    <div className="app-root">
      {/* Header */}
      <header className="app-header" style={{ borderColor: semantic.border, backgroundColor: '#0f0f12' }}>
        <div className="header-brand">
          <div className="header-brand-icon">
            <Palette size={20} />
          </div>
          <div>
            <h1 style={{ color: '#fff' }}>Design System Generator</h1>
            <p style={{ color: 'rgba(255,255,255,0.4)' }}>Edit tokens and export design.md</p>
          </div>
        </div>

        <div className="header-actions">
          <button
            className="header-btn"
            onClick={handleReset}
            title="Reset to defaults"
          >
            <RotateCcw size={16} />
          </button>
          <button
            className="header-btn"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            title="Toggle preview theme"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button
            className="header-btn"
            onClick={() => setIsMarkdownOpen(!isMarkdownOpen)}
            title="Toggle Markdown Panel"
            style={{ color: isMarkdownOpen ? '#6366f1' : 'inherit' }}
          >
            {isMarkdownOpen ? <SidebarOpen size={16} /> : <SidebarClose size={16} />}
          </button>
        </div>
      </header>

      {/* Main Body */}
      <div className="app-body" style={{ display: 'flex', flexDirection: 'row', overflow: 'hidden' }}>
        
        {/* LEFT: Editor */}
        <div className="editor-area" style={{ flex: 1, backgroundColor: semantic.bgDefault, color: semantic.textPrimary, overflowY: 'auto' }}>
          {/* Tabs */}
          <nav className="editor-tabs">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`editor-tab ${activeTab === tab.id ? 'active' : ''}`}
                style={
                  activeTab !== tab.id
                    ? { color: semantic.textSecondary }
                    : {}
                }
              >
                <tab.icon size={15} />
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Editor Content */}
          <div className="editor-content">
            {renderEditor()}
          </div>
        </div>

        {/* DRAG HANDLE */}
        {isMarkdownOpen && (
          <div 
            onMouseDown={handleMouseDown}
            style={{ 
              width: 8, 
              cursor: 'ew-resize', 
              backgroundColor: semantic.border, 
              zIndex: 10,
              transition: 'background-color 0.2s',
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#6366f1'}
            onMouseLeave={(e) => {
              if (!isResizing.current) e.target.style.backgroundColor = semantic.border;
            }}
          />
        )}

        {/* RIGHT: design.md preview */}
        {isMarkdownOpen && (
          <div style={{ width: markdownWidth, backgroundColor: semantic.bgSurface, display: 'flex', flexDirection: 'column' }}>
            <PreviewPanel
              markdown={markdown}
              semantic={semantic}
              isOpen={true}
              onClose={() => setIsMarkdownOpen(false)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
