'use client';

import { useState } from 'react';
import { FileText, Copy, Check, Download } from 'lucide-react';

export default function PreviewPanel({ markdown, semantic }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = markdown;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'design.md';
    link.click();
    URL.revokeObjectURL(url);
  };

  const renderMarkdown = () => {
    const lines = markdown.split('\n');
    return lines.map((line, i) => {
      if (line.startsWith('# ')) {
        return (
          <h1 key={i} style={{ color: semantic.textPrimary }}>
            {line.replace('# ', '')}
          </h1>
        );
      }
      if (line.startsWith('## ')) {
        return (
          <h2 key={i} style={{ color: '#6366f1' }}>
            {line.replace('## ', '')}
          </h2>
        );
      }
      if (line.startsWith('> ')) {
        return (
          <span key={i} className="token-line" style={{ opacity: 0.5, fontStyle: 'italic' }}>
            {line.replace('> ', '')}
          </span>
        );
      }
      if (line === '```css' || line === '```') {
        return null;
      }
      if (line === '---') {
        return (
          <hr
            key={i}
            style={{
              border: 'none',
              borderTop: `1px solid ${semantic.border}`,
              margin: '16px 0',
            }}
          />
        );
      }
      if (line.startsWith('--')) {
        const parts = line.split(': ');
        return (
          <span key={i} className="token-line">
            <span style={{ color: '#6366f1' }}>{parts[0]}</span>
            <span style={{ opacity: 0.4 }}>: </span>
            <span style={{ color: semantic.textPrimary }}>{parts.slice(1).join(': ')}</span>
          </span>
        );
      }
      if (line.startsWith('**')) {
        return (
          <span key={i} className="token-line" style={{ fontWeight: 700, fontFamily: 'var(--font-sans)' }}>
            {line.replace(/\*\*/g, '').replace(/`/g, '')}
          </span>
        );
      }
      if (line.startsWith('*') && line.endsWith('*')) {
        return (
          <span key={i} className="token-line" style={{ opacity: 0.4, fontStyle: 'italic', fontSize: 11 }}>
            {line.replace(/\*/g, '')}
          </span>
        );
      }
      if (line.trim() === '') {
        return <span key={i} className="token-line">&nbsp;</span>;
      }
      return (
        <span key={i} className="token-line" style={{ color: semantic.textSecondary }}>
          {line}
        </span>
      );
    });
  };

  return (
    <div
      className="preview-panel open"
      style={{
        borderColor: semantic.border,
        backgroundColor: semantic.bgSurface,
        height: '100%',
        width: '100%',
        position: 'relative'
      }}
    >
      <div className="preview-panel-header" style={{ borderColor: semantic.border }}>
        <div className="preview-panel-title">
          <FileText size={16} style={{ color: '#6366f1' }} />
          design.md
        </div>
        <div className="preview-panel-actions">
          <button
            className="btn btn-icon btn-ghost"
            onClick={handleCopy}
            title="Copy to clipboard"
            style={{ color: semantic.textSecondary }}
          >
            {copied ? <Check size={16} style={{ color: '#22c55e' }} /> : <Copy size={16} />}
          </button>
          <button
            className="btn btn-icon btn-ghost"
            onClick={handleDownload}
            title="Download design.md"
            style={{ color: semantic.textSecondary }}
          >
            <Download size={16} />
          </button>
        </div>
      </div>
      <div className="preview-content" style={{ overflowY: 'auto', height: 'calc(100% - 48px)' }}>
        <div className="markdown-preview" style={{ color: semantic.textPrimary }}>
          {renderMarkdown()}
        </div>
      </div>
    </div>
  );
}
