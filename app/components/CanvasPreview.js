'use client';

import {
  Bell, Search, Heart, ShoppingCart, Star,
  ChevronRight, User, Mail, Lock, ArrowRight,
  Check, AlertCircle, AlertTriangle, Info,
  Home, Settings, BarChart3, MessageSquare
} from 'lucide-react';

export default function CanvasPreview({ tokens, semantic, theme, device = 'mobile' }) {
  const t = tokens;
  const s = semantic;
  const primary = s.primary || '#6366f1';
  const secondary = s.secondary || '#a855f7';
  const success = t.colors.primitive.semantic.success || '#22c55e';
  const error = t.colors.primitive.semantic.error || '#ef4444';
  const warning = t.colors.primitive.semantic.warning || '#f59e0b';

  const fontFamily = t.typography.fontFamily || "'Inter', sans-serif";
  const sizes = t.typography.size;
  const weights = t.typography.weight;
  const leading = t.typography.leading;

  const radius = t.radius;
  const shadow = t.shadow;
  const spacing = t.spacing;
  const motion = t.motion;

  const sp = (key) => spacing[key] || '0px';
  const rd = (key) => radius[key] || '8px';
  const sh = (key) => shadow[key] || 'none';
  const sz = (key) => sizes[key] || '16px';
  const wt = (key) => weights[key] || '400';
  const ld = (key) => leading[key] || '1.5';
  const mt = (key) => motion[key] || '250ms';

  return (
    <div className="canvas-viewport">
      <div
        className={device === 'web' ? 'canvas-web' : 'canvas-phone'}
        style={{
          fontFamily,
          backgroundColor: s.bg,
          color: s.text,
          '--canvas-primary': primary,
          '--canvas-secondary': secondary,
          '--canvas-surface': s.surface,
          '--canvas-border': s.border,
          '--canvas-text': s.text,
          '--canvas-subtle': s.textSubtle,
        }}
      >
        {/* Status Bar */}
        {device === 'mobile' && (
          <div className="canvas-statusbar" style={{ backgroundColor: primary }}>
            <span style={{ fontSize: 11, fontWeight: wt('bold') || 700, color: 'white' }}>9:41</span>
            <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              <div style={{ width: 14, height: 8, borderRadius: 2, border: '1px solid white', position: 'relative' }}>
                <div style={{ position: 'absolute', inset: 1, borderRadius: 1, backgroundColor: 'white', width: '70%' }} />
              </div>
            </div>
          </div>
        )}

        {/* App Header */}
        <div
          style={{
            backgroundColor: primary,
            padding: `${sp('4')} ${sp('4')}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h1 style={{
            fontSize: sz('lg') || '20px',
            fontWeight: wt('bold') || 700,
            color: 'white',
            lineHeight: ld('tight'),
          }}>
            Dashboard
          </h1>
          <div style={{ display: 'flex', gap: sp('2'), alignItems: 'center' }}>
            <div style={{
              width: 32, height: 32, borderRadius: rd('full'),
              backgroundColor: 'rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: `all ${mt('fast')}`,
              cursor: 'pointer',
            }}>
              <Search size={14} color="white" />
            </div>
            <div style={{
              width: 32, height: 32, borderRadius: rd('full'),
              backgroundColor: 'rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative',
            }}>
              <Bell size={14} color="white" />
              <div style={{
                position: 'absolute', top: -2, right: -2,
                width: 10, height: 10, borderRadius: rd('full'),
                backgroundColor: error,
                border: `2px solid ${primary}`,
              }} />
            </div>
          </div>
        </div>

        {/* Content scroll area */}
        <div style={{ flex: 1, overflow: 'auto', padding: sp('4') }}>
          {/* Welcome Card */}
          <div style={{
            background: primary,
            borderRadius: rd('lg'),
            padding: sp('5') || '24px',
            marginBottom: sp('4'),
            boxShadow: sh('md'),
            color: 'white',
          }}>
            <p style={{ fontSize: sz('sm'), opacity: 0.8, marginBottom: sp('1'), lineHeight: ld('normal') }}>
              Welcome back,
            </p>
            <h2 style={{
              fontSize: sz('xl') || '24px',
              fontWeight: wt('bold'),
              lineHeight: ld('tight'),
              marginBottom: sp('3') || '12px',
            }}>
              John Doe
            </h2>
            <button style={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              border: '1px solid rgba(255,255,255,0.3)',
              color: 'white',
              padding: `${sp('2')} ${sp('4')}`,
              borderRadius: rd('md'),
              fontSize: sz('sm'),
              fontWeight: wt('medium'),
              fontFamily,
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: sp('1'),
              transition: `all ${mt('fast')}`,
            }}>
              View Profile <ArrowRight size={12} />
            </button>
          </div>

          {/* Stats Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: sp('2'), marginBottom: sp('4') }}>
            {[
              { label: 'Revenue', value: '$12.4k', color: primary },
              { label: 'Users', value: '2,845', color: success },
              { label: 'Orders', value: '384', color: secondary },
            ].map((stat) => (
              <div key={stat.label} style={{
                backgroundColor: s.surface,
                border: `1px solid ${s.border}`,
                borderRadius: rd('md'),
                padding: sp('3') || '12px',
                boxShadow: sh('sm'),
                transition: `all ${mt('normal')}`,
              }}>
                <p style={{ fontSize: 10, color: s.textSubtle, fontWeight: wt('medium'), marginBottom: 2 }}>
                  {stat.label}
                </p>
                <p style={{ fontSize: sz('lg'), fontWeight: wt('bold'), color: stat.color, lineHeight: ld('tight') }}>
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Section Title */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            marginBottom: sp('3') || '12px',
          }}>
            <h3 style={{
              fontSize: sz('md'),
              fontWeight: wt('semibold') || wt('bold'),
              lineHeight: ld('tight'),
            }}>
              Recent Activity
            </h3>
            <span style={{ fontSize: sz('sm'), color: primary, fontWeight: wt('medium'), cursor: 'pointer' }}>
              See all
            </span>
          </div>

          {/* List Items */}
          {[
            { icon: ShoppingCart, title: 'New order received', desc: '2 min ago', badge: success, badgeText: 'New' },
            { icon: User, title: 'User signed up', desc: '15 min ago', badge: primary, badgeText: 'User' },
            { icon: MessageSquare, title: 'New message', desc: '1 hour ago', badge: secondary, badgeText: 'Chat' },
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: sp('3') || '12px',
              padding: `${sp('3') || '12px'} 0`,
              borderBottom: i < 2 ? `1px solid ${s.border}` : 'none',
              transition: `all ${mt('fast')}`,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: rd('md'),
                backgroundColor: `${item.badge}18`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <item.icon size={16} color={item.badge} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  fontSize: sz('sm'), fontWeight: wt('medium'),
                  lineHeight: ld('tight'),
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>
                  {item.title}
                </p>
                <p style={{ fontSize: 10, color: s.textSubtle, marginTop: 1 }}>{item.desc}</p>
              </div>
              <span style={{
                fontSize: 9, fontWeight: wt('bold'),
                padding: `2px ${sp('2')}`,
                borderRadius: rd('full'),
                backgroundColor: `${item.badge}18`,
                color: item.badge,
              }}>
                {item.badgeText}
              </span>
            </div>
          ))}

          {/* Form Section */}
          <div style={{ marginTop: sp('5') || '24px' }}>
            <h3 style={{
              fontSize: sz('md'), fontWeight: wt('semibold') || wt('bold'),
              marginBottom: sp('3') || '12px', lineHeight: ld('tight'),
            }}>
              Quick Action
            </h3>
            <div style={{
              backgroundColor: s.surface,
              border: `1px solid ${s.border}`,
              borderRadius: rd('lg'),
              padding: sp('4'),
              boxShadow: sh('sm'),
            }}>
              <div style={{ marginBottom: sp('3') || '12px' }}>
                <label style={{ fontSize: 11, fontWeight: wt('medium'), color: s.textSubtle, marginBottom: 4, display: 'block' }}>
                  Email
                </label>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: sp('2'),
                  border: `1px solid ${s.border}`,
                  borderRadius: rd('md'),
                  padding: `${sp('2')} ${sp('3') || '12px'}`,
                  backgroundColor: s.bg,
                  transition: `border-color ${mt('fast')}`,
                }}>
                  <Mail size={14} color={s.textSubtle} />
                  <span style={{ fontSize: sz('sm'), color: s.textSubtle }}>user@example.com</span>
                </div>
              </div>
              <div style={{ marginBottom: sp('4') }}>
                <label style={{ fontSize: 11, fontWeight: wt('medium'), color: s.textSubtle, marginBottom: 4, display: 'block' }}>
                  Password
                </label>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: sp('2'),
                  border: `1px solid ${s.border}`,
                  borderRadius: rd('md'),
                  padding: `${sp('2')} ${sp('3') || '12px'}`,
                  backgroundColor: s.bg,
                  transition: `border-color ${mt('fast')}`,
                }}>
                  <Lock size={14} color={s.textSubtle} />
                  <span style={{ fontSize: sz('sm'), color: s.textSubtle }}>••••••••</span>
                </div>
              </div>
              <button style={{
                width: '100%',
                padding: `${sp('3') || '12px'}`,
                backgroundColor: primary,
                color: 'white',
                border: 'none',
                borderRadius: rd('md'),
                fontSize: sz('sm'),
                fontWeight: wt('bold'),
                fontFamily,
                cursor: 'pointer',
                boxShadow: sh('md'),
                transition: `all ${mt('fast')}`,
              }}>
                Sign In
              </button>
            </div>
          </div>

          {/* Alert States */}
          <div style={{ marginTop: sp('4'), display: 'flex', flexDirection: 'column', gap: sp('2') }}>
            {[
              { icon: Check, color: success, text: 'Operation successful', bg: `${success}12` },
              { icon: AlertCircle, color: error, text: 'Something went wrong', bg: `${error}12` },
              { icon: AlertTriangle, color: warning, text: 'Please review changes', bg: `${warning}12` },
            ].map((alert, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: sp('2'),
                padding: `${sp('2')} ${sp('3') || '12px'}`,
                borderRadius: rd('md'),
                backgroundColor: alert.bg,
                border: `1px solid ${alert.color}25`,
                transition: `all ${mt('fast')}`,
              }}>
                <alert.icon size={14} color={alert.color} />
                <span style={{ fontSize: sz('sm'), fontWeight: wt('medium'), color: alert.color }}>
                  {alert.text}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom spacer for nav */}
          {device === 'mobile' && <div style={{ height: 64 }} />}
        </div>

        {/* Bottom Nav */}
        {device === 'mobile' && (
          <div style={{
            display: 'flex',
            borderTop: `1px solid ${s.border}`,
            backgroundColor: s.surface,
            padding: `${sp('2')} 0`,
          }}>
            {[
              { icon: Home, label: 'Home', active: true },
              { icon: BarChart3, label: 'Stats', active: false },
              { icon: MessageSquare, label: 'Chat', active: false },
              { icon: Settings, label: 'Settings', active: false },
            ].map((nav) => (
              <div key={nav.label} style={{
                flex: 1,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
                cursor: 'pointer',
                transition: `all ${mt('fast')}`,
              }}>
                <nav.icon size={18} color={nav.active ? primary : s.textSubtle} />
                <span style={{
                  fontSize: 9,
                  fontWeight: nav.active ? (wt('bold') || 700) : (wt('regular') || 400),
                  color: nav.active ? primary : s.textSubtle,
                }}>
                  {nav.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
