# Design System — Kapsamlı Tasarım Rehberi

> Bu döküman, tutarlı, erişilebilir ve ölçeklenebilir bir ürün deneyimi inşa etmek için temel tasarım kurallarını tanımlar.

---

## İçindekiler

1. [Tasarım Felsefesi](#1-tasarım-felsefesi)
2. [Renkler](#2-renkler)
3. [Tipografi](#3-tipografi)
4. [Boşluk & Layout](#4-boşluk--layout)
5. [Grid Sistemi](#5-grid-sistemi)
6. [Breakpoint'ler & Responsive Tasarım](#6-breakpointler--responsive-tasarım)
7. [Gölgeler & Derinlik](#7-gölgeler--derinlik)
8. [Köşe Yuvarlaklığı](#8-köşe-yuvarlaklığı)
9. [İkonografi](#9-i̇konografi)
10. [Görseller & Medya](#10-görseller--medya)
11. [Animasyon & Geçişler](#11-animasyon--geçişler)
12. [Bileşen Kuralları](#12-bileşen-kuralları)
13. [Erişilebilirlik](#13-erişilebilirlik)
14. [Dark Mode](#14-dark-mode)
15. [Yazım & Ton](#15-yazım--ton)
16. [Token Referansı](#16-token-referansı)

---

## 1. Tasarım Felsefesi

### Temel İlkeler

| İlke | Açıklama |
|------|----------|
| **Netlik** | Her element bir amaca hizmet eder. Karmaşıklık asla dekoratif değildir. |
| **Tutarlılık** | Aynı eylem, aynı görünümü üretir — her platformda, her ekranda. |
| **Erişilebilirlik** | Tasarım herkese açıktır. WCAG 2.1 AA standardı minimum gereksinimdir. |
| **Hız** | Kullanıcı, sistemi beklemez. Algısal performans, gerçek performans kadar önemlidir. |
| **Ölçeklenebilirlik** | Bugün için değil, yarın için tasarla. Token-tabanlı sistem zorunludur. |

### Tasarım Karar Hiyerarşisi

```
1. Kullanıcı ihtiyacı
2. Erişilebilirlik
3. Platform standartları
4. Marka uyumu
5. Estetik tercih
```

---

## 2. Renkler

### Renk Paleti Yapısı

Renk sistemi üç katmandan oluşur:
- **Primitive (Ham)**: Sayısal renk değerleri
- **Semantic (Anlamsal)**: Rol bazlı token'lar
- **Component (Bileşen)**: Spesifik kullanım token'ları

---

### 2.1 Primary Palette

```
Primary-50:   #EEF2FF   — Çok açık arka plan tonu
Primary-100:  #E0E7FF   — Hover arka planları
Primary-200:  #C7D2FE   — Disabled durumlar
Primary-300:  #A5B4FC   — Dekoratif elementler
Primary-400:  #818CF8   — İkincil aksanlar
Primary-500:  #6366F1   — ANA MARKA RENGİ
Primary-600:  #4F46E5   — Hover durumu
Primary-700:  #4338CA   — Active / Pressed
Primary-800:  #3730A3   — Koyu vurgu
Primary-900:  #312E81   — En koyu ton
```

### 2.2 Neutral Palette

```
Neutral-0:    #FFFFFF   — Saf beyaz
Neutral-50:   #F8FAFC   — Sayfa arka planı
Neutral-100:  #F1F5F9   — Kart / Panel arka planı
Neutral-200:  #E2E8F0   — Kenarlıklar
Neutral-300:  #CBD5E1   — Disabled kenarlıklar
Neutral-400:  #94A3B8   — Placeholder metin
Neutral-500:  #64748B   — İkincil metin
Neutral-600:  #475569   — Yardımcı metin
Neutral-700:  #334155   — Gövde metni
Neutral-800:  #1E293B   — Başlıklar
Neutral-900:  #0F172A   — Maksimum kontrast
Neutral-1000: #020617   — Saf siyah yakını
```

### 2.3 Semantic Renkler

```
Success-50:   #F0FDF4
Success-500:  #22C55E   — Başarı / Onay
Success-700:  #15803D   — Başarı koyu

Warning-50:   #FFFBEB
Warning-500:  #F59E0B   — Uyarı / Dikkat
Warning-700:  #B45309   — Uyarı koyu

Danger-50:    #FFF1F2
Danger-500:   #EF4444   — Hata / Tehlike
Danger-700:   #B91C1C   — Hata koyu

Info-50:      #EFF6FF
Info-500:     #3B82F6   — Bilgi
Info-700:     #1D4ED8   — Bilgi koyu
```

### 2.4 Renk Kullanım Kuralları

```
✅ DOĞRU
- Metin/Arka plan kontrast oranı: minimum 4.5:1 (küçük metin)
- Metin/Arka plan kontrast oranı: minimum 3:1 (büyük metin, 18px+)
- Kritik bilgiyi yalnızca renkle aktarma — ikon veya metin ekle

❌ YANLIŞ
- Primary-300 üzerine beyaz metin (yetersiz kontrast)
- Semantic rengi dekoratif amaçla kullanmak
- Marka paletinin dışına çıkmak
```

### 2.5 CSS Değişkenleri (Token'lar)

```css
:root {
  /* Primary */
  --color-primary-50:  #EEF2FF;
  --color-primary-500: #6366F1;
  --color-primary-600: #4F46E5;
  --color-primary-700: #4338CA;

  /* Semantic */
  --color-bg-default:    var(--color-neutral-50);
  --color-bg-surface:    var(--color-neutral-0);
  --color-bg-elevated:   var(--color-neutral-0);
  --color-border:        var(--color-neutral-200);
  --color-text-primary:  var(--color-neutral-800);
  --color-text-secondary:var(--color-neutral-500);
  --color-text-disabled: var(--color-neutral-400);

  /* Interactive */
  --color-interactive-default: var(--color-primary-500);
  --color-interactive-hover:   var(--color-primary-600);
  --color-interactive-active:  var(--color-primary-700);
  --color-interactive-focus:   var(--color-primary-500);
}
```

---

## 3. Tipografi

### 3.1 Font Aileleri

```
Display / Başlık:   "Plus Jakarta Sans", sans-serif
Gövde / UI:         "Inter", sans-serif
Kod / Mono:         "JetBrains Mono", monospace
```

**CDN Yüklemesi:**
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### 3.2 Type Scale

| Token | Size | Line Height | Weight | Kullanım |
|-------|------|-------------|--------|----------|
| `text-xs` | 11px / 0.6875rem | 1.5 | 400 | Label, badge |
| `text-sm` | 13px / 0.8125rem | 1.5 | 400 | Yardımcı metin |
| `text-base` | 15px / 0.9375rem | 1.6 | 400 | Gövde metni (default) |
| `text-md` | 17px / 1.0625rem | 1.6 | 400 | Vurgulu gövde |
| `text-lg` | 20px / 1.25rem | 1.4 | 500 | Alt başlık |
| `text-xl` | 24px / 1.5rem | 1.3 | 600 | H3 |
| `text-2xl` | 30px / 1.875rem | 1.25 | 700 | H2 |
| `text-3xl` | 36px / 2.25rem | 1.2 | 700 | H1 |
| `text-4xl` | 48px / 3rem | 1.1 | 800 | Display |
| `text-5xl` | 60px / 3.75rem | 1.05 | 800 | Hero |

### 3.3 Başlık Hiyerarşisi

```
H1  — Sayfa başlığı. Sayfada yalnızca bir adet bulunur.
      Font: Plus Jakarta Sans / 36px–48px / Bold 700–800
      
H2  — Ana bölüm başlıkları
      Font: Plus Jakarta Sans / 28px–36px / Semibold 600–700
      
H3  — Alt bölüm başlıkları
      Font: Plus Jakarta Sans / 22px–28px / Semibold 600
      
H4  — Kart başlıkları, widget başlıkları
      Font: Inter / 18px–22px / Medium 500–600
      
H5  — Mikro başlıklar, etiketler
      Font: Inter / 14px–16px / Semibold 600
```

### 3.4 Tipografi Kuralları

```
✅ DOĞRU
- Satır uzunluğu: 55–80 karakter arası (okunabilirlik)
- Paragraf arası boşluk: font-size × 1.5
- Tüm büyük harf sadece etiket ve kısa metinlerde (max 3 kelime)
- letter-spacing: uzun paragraflar için 0, başlıklar için -0.02em

❌ YANLIŞ
- 3'ten fazla farklı font boyutu aynı bileşende
- Italik kullanımını dekoratif amaçla yaymak
- 16px altında regular weight metin (okunabilirlik sorunu)
- Yalnızca büyük harfle paragraf yazmak
```

### 3.5 CSS Token'ları

```css
:root {
  /* Font Families */
  --font-display: 'Plus Jakarta Sans', sans-serif;
  --font-body:    'Inter', sans-serif;
  --font-mono:    'JetBrains Mono', monospace;

  /* Font Sizes */
  --text-xs:   0.6875rem;  /* 11px */
  --text-sm:   0.8125rem;  /* 13px */
  --text-base: 0.9375rem;  /* 15px */
  --text-lg:   1.25rem;    /* 20px */
  --text-xl:   1.5rem;     /* 24px */
  --text-2xl:  1.875rem;   /* 30px */
  --text-3xl:  2.25rem;    /* 36px */
  --text-4xl:  3rem;       /* 48px */

  /* Font Weights */
  --font-regular:   400;
  --font-medium:    500;
  --font-semibold:  600;
  --font-bold:      700;
  --font-extrabold: 800;

  /* Line Heights */
  --leading-tight:  1.2;
  --leading-snug:   1.35;
  --leading-normal: 1.5;
  --leading-relaxed:1.65;
}
```

---

## 4. Boşluk & Layout

### 4.1 Spacing Scale (8px Tabanlı)

Tüm boşluk değerleri **8px** temel biriminin katlarıdır.

| Token | px | rem | Kullanım |
|-------|----|----|----------|
| `space-1` | 4px | 0.25rem | Mikro (ikon-metin arası) |
| `space-2` | 8px | 0.5rem | Sıkı gruplar |
| `space-3` | 12px | 0.75rem | İçerik içi boşluk |
| `space-4` | 16px | 1rem | Bileşen padding (küçük) |
| `space-5` | 20px | 1.25rem | Bileşen padding (orta) |
| `space-6` | 24px | 1.5rem | Kart padding |
| `space-8` | 32px | 2rem | Bölüm içi boşluk |
| `space-10` | 40px | 2.5rem | Büyük bileşen arası |
| `space-12` | 48px | 3rem | Bölüm arası (küçük) |
| `space-16` | 64px | 4rem | Bölüm arası (orta) |
| `space-20` | 80px | 5rem | Sayfa bölümleri arası |
| `space-24` | 96px | 6rem | Hero ve büyük bloklar |
| `space-32` | 128px | 8rem | Maksimum bölüm boşluğu |

### 4.2 Padding Kuralları

```
Buton (sm):    padding: 6px 12px
Buton (md):    padding: 10px 20px
Buton (lg):    padding: 14px 28px

Kart:          padding: 24px (desktop), 16px (mobile)
Modal:         padding: 32px (desktop), 20px (mobile)
Input:         padding: 10px 14px
```

---

## 5. Grid Sistemi

### 5.1 Temel Grid

```
Sütun sayısı : 12
Gutter (boşluk): 24px (desktop), 16px (tablet), 12px (mobile)
Margin (kenar): 0 auto (container ile sağlanır)
```

### 5.2 Container Genişlikleri

```css
.container {
  width: 100%;
  margin-inline: auto;
  padding-inline: var(--space-4); /* 16px */
}

/* Kırılma noktalarına göre max-width */
@media (min-width: 640px)  { .container { max-width: 640px;  } }
@media (min-width: 768px)  { .container { max-width: 768px;  } }
@media (min-width: 1024px) { .container { max-width: 1024px; } }
@media (min-width: 1280px) { .container { max-width: 1280px; } }
@media (min-width: 1536px) { .container { max-width: 1440px; } }
```

### 5.3 Layout Kalıpları

```
Tam genişlik:     12/12 sütun
İki sütun eşit:  6/12 + 6/12
İçerik + Kenar:  8/12 + 4/12
Geniş + Dar:     9/12 + 3/12
Üç eşit:        4/12 + 4/12 + 4/12
Dört eşit:      3/12 × 4
```

---

## 6. Breakpoint'ler & Responsive Tasarım

### 6.1 Breakpoint Tablosu

| İsim | px | Hedef Cihaz |
|------|----|-------------|
| `xs` | 0px – 479px | Küçük telefon |
| `sm` | 480px – 639px | Telefon |
| `md` | 640px – 767px | Büyük telefon / küçük tablet |
| `lg` | 768px – 1023px | Tablet |
| `xl` | 1024px – 1279px | Küçük laptop |
| `2xl` | 1280px – 1535px | Laptop / Desktop |
| `3xl` | 1536px+ | Büyük ekran |

### 6.2 CSS Medya Sorguları

```css
/* Mobile First yaklaşımı — küçükten büyüğe */
/* xs: default (breakpoint yok) */
@media (min-width: 480px) { /* sm */ }
@media (min-width: 640px) { /* md */ }
@media (min-width: 768px) { /* lg */ }
@media (min-width: 1024px){ /* xl */ }
@media (min-width: 1280px){ /* 2xl */ }
@media (min-width: 1536px){ /* 3xl */ }
```

### 6.3 Responsive Tasarım Kuralları

```
✅ DOĞRU
- Mobile-first: önce mobile, sonra büyük ekrana doğru genişlet
- Dokunmatik hedef alanı min 44×44px (Apple HIG) / 48×48px (Material)
- Breakpoint'lerde font boyutu artışı: mobile base → desktop base + %10–20
- Navigasyon: lg ve altında hamburger menü veya bottom nav
- Tablo: md ve altında yatay kaydırma veya kart görünümüne dönüşüm

❌ YANLIŞ
- Piksel değerleri sabit bırakmak (rem / % kullan)
- Desktop-only elementleri "display:none" ile gizlemek (performans kaybı)
- Farklı breakpoint'lerde farklı renkler / fontlar kullanmak
```

### 6.4 Tipografide Responsive Ölçek

```css
/* Fluid typography — clamp() ile */
:root {
  --text-h1: clamp(2rem, 5vw + 1rem, 3.5rem);
  --text-h2: clamp(1.5rem, 3vw + 0.75rem, 2.5rem);
  --text-h3: clamp(1.25rem, 2vw + 0.5rem, 1.875rem);
  --text-body: clamp(0.9375rem, 1vw + 0.5rem, 1.0625rem);
}
```

---

## 7. Gölgeler & Derinlik

### 7.1 Elevation Seviyeleri

```
Elevation 0 — Düz yüzey (arka plan)
Elevation 1 — Kart, panel
Elevation 2 — Açılır menü (dropdown), tooltip
Elevation 3 — Modal, drawer
Elevation 4 — Toast, snackbar
Elevation 5 — Sticky header
```

### 7.2 Shadow Token'ları

```css
:root {
  --shadow-sm:  0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md:  0 4px 6px -1px rgb(0 0 0 / 0.07),
                0 2px 4px -2px rgb(0 0 0 / 0.05);
  --shadow-lg:  0 10px 15px -3px rgb(0 0 0 / 0.08),
                0 4px 6px -4px rgb(0 0 0 / 0.05);
  --shadow-xl:  0 20px 25px -5px rgb(0 0 0 / 0.08),
                0 8px 10px -6px rgb(0 0 0 / 0.05);
  --shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.2);
  --shadow-inner: inset 0 2px 4px 0 rgb(0 0 0 / 0.05);

  /* Renkli gölge (marka rengi) */
  --shadow-primary: 0 4px 14px 0 rgb(99 102 241 / 0.3);
}
```

### 7.3 Gölge Kullanım Kuralları

```
Elevation 1 → shadow-sm veya shadow-md
Elevation 2 → shadow-lg
Elevation 3 → shadow-xl
Elevation 4 → shadow-2xl

Renkli gölge (shadow-primary):
  → Sadece primary butonlarda, hover durumunda
  → Kritik CTA'larda vurgu için

❌ Birden fazla elementa aynı elevation seviyesini verme.
❌ Gölgeyi border yerine kullanma (ikisi birlikte da olabilir ama ayrı rol oynar).
```

---

## 8. Köşe Yuvarlaklığı

### 8.1 Radius Scale

```css
:root {
  --radius-none: 0px;
  --radius-sm:   4px;    /* Küçük etiket, badge */
  --radius-md:   8px;    /* Input, küçük kart */
  --radius-lg:   12px;   /* Kart, panel */
  --radius-xl:   16px;   /* Modal, büyük kart */
  --radius-2xl:  24px;   /* Büyük blok, hero kart */
  --radius-full: 9999px; /* Hap (pill) şekli, avatar */
}
```

### 8.2 Bileşen–Radius Eşleştirmesi

| Bileşen | Radius |
|---------|--------|
| Buton (sm) | `radius-md` (8px) |
| Buton (md/lg) | `radius-lg` (12px) |
| Pill / Tag | `radius-full` |
| Input | `radius-md` (8px) |
| Kart | `radius-lg` (12px) |
| Modal | `radius-xl` (16px) |
| Avatar | `radius-full` |
| Tooltip | `radius-sm` (4px) |
| Toast | `radius-lg` (12px) |

---

## 9. İkonografi

### 9.1 İkon Kütüphanesi

**Birincil:** [Lucide Icons](https://lucide.dev) — açık kaynak, tutarlı stroke stili  
**İkincil:** Özel SVG ikonlar (marka öğeleri için)

### 9.2 İkon Boyutları

| İsim | px | Kullanım |
|------|----|----|
| `icon-xs` | 12px | Badge içi |
| `icon-sm` | 16px | Metin satırı içi |
| `icon-md` | 20px | Buton ikonu (default) |
| `icon-lg` | 24px | Standalone ikon |
| `icon-xl` | 32px | Özellik ikonu |
| `icon-2xl` | 48px | Boş durum, onboarding |

### 9.3 İkon Kullanım Kuralları

```
✅ DOĞRU
- Stroke kalınlığı: 1.5px (tüm iconlar aynı olmalı)
- Renk: currentColor kullan — ebeveyn elementin rengini miras alır
- Metin yanında ikon: dikey hizalama middle (vertical-align: middle)
- Aksiyonu olan ikon: aria-label zorunlu
- Dekoratif ikon: aria-hidden="true"

❌ YANLIŞ
- Farklı kütüphanelerden karıştırılmış ikonlar (stil tutarsızlığı)
- İkon rengi için hardcoded hex kullanmak
- 12px altında ikon (erişilemez)
```

### 9.4 SVG Optimizasyon

```bash
# SVGO ile optimize et
npx svgo icon.svg -o icon.min.svg

# Hedef: viewBox="0 0 24 24", gereksiz attribute yok
```

---

## 10. Görseller & Medya

### 10.1 Görsel Oranları

```
16:9   → Hero, banner, video thumbnail
4:3    → Ürün görseli, kart medyası
1:1    → Avatar, profil fotoğrafı, kare kart
3:2    → Blog post görseli
2:3    → Mobil hero, dikey kart
```

### 10.2 Görsel Kalite Standartları

```
Format önceliği: WebP > AVIF > JPEG (fotoğraf) / PNG (şeffaflık)
Sıkıştırma: Kalite 80–85 (WebP), 85–90 (JPEG)
Max dosya boyutu:
  Thumbnail  : 50KB
  Kart görseli: 150KB
  Hero görseli: 300KB
  Full width  : 500KB
```

### 10.3 Responsive Görsel

```html
<picture>
  <source
    media="(min-width: 1024px)"
    srcset="hero-lg.webp 1x, hero-lg-2x.webp 2x"
    type="image/webp"
  >
  <source
    media="(min-width: 640px)"
    srcset="hero-md.webp 1x, hero-md-2x.webp 2x"
    type="image/webp"
  >
  <img
    src="hero-sm.webp"
    alt="Açıklayıcı alt metin"
    width="800"
    height="450"
    loading="lazy"
    decoding="async"
  >
</picture>
```

### 10.4 Aspect Ratio CSS

```css
.media-card   { aspect-ratio: 16 / 9; }
.media-product{ aspect-ratio: 4 / 3; }
.media-avatar { aspect-ratio: 1 / 1; }
.media-hero   { aspect-ratio: 3 / 2; }

img, video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}
```

---

## 11. Animasyon & Geçişler

### 11.1 Süre Standartları

```css
:root {
  --duration-instant: 0ms;
  --duration-fast:    100ms;   /* Mikro etkileşim (hover, focus) */
  --duration-normal:  200ms;   /* Genel geçişler */
  --duration-slow:    350ms;   /* Modal aç/kapa, dropdown */
  --duration-slower:  500ms;   /* Sayfa geçişleri */
  --duration-slowest: 800ms;   /* Karmaşık animasyonlar */
}
```

### 11.2 Easing Fonksiyonları

```css
:root {
  /* Standart */
  --ease-linear:   linear;
  --ease-in:       cubic-bezier(0.4, 0, 1, 1);
  --ease-out:      cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out:   cubic-bezier(0.4, 0, 0.2, 1);

  /* Kişilik */
  --ease-bounce:   cubic-bezier(0.68, -0.55, 0.265, 1.55);
  --ease-spring:   cubic-bezier(0.175, 0.885, 0.32, 1.275);
  --ease-smooth:   cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
```

### 11.3 Animasyon Kuralları

```
Enter (gelme):   ease-out — hız azalarak durur (natural)
Exit (gitme):    ease-in  — hız artarak kaybolur (snappy)
Position:        ease-in-out — yumuşak kayma

Hover geçişi:    200ms ease-out
Focus halkası:   150ms ease-out
Açılır menü:     250ms ease-out (aşağı kaydırma)
Modal açma:      300ms ease-out (scale + opacity)
Toast:           350ms ease-spring
Sayfa geçişi:    400ms ease-smooth
```

### 11.4 Erişilebilir Animasyon

```css
/* Prefers-reduced-motion: hareket hassasiyeti olan kullanıcılar */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 12. Bileşen Kuralları

### 12.1 Buton

**Varyantlar:** `primary` · `secondary` · `ghost` · `danger` · `link`  
**Boyutlar:** `sm` · `md` · `lg`  
**Durumlar:** `default` · `hover` · `active` · `focus` · `disabled` · `loading`

```
Primary buton:
  Arkaplan: --color-primary-500
  Metin:    #FFFFFF
  Hover:    --color-primary-600
  Active:   --color-primary-700
  Disabled: opacity 0.4, cursor not-allowed

Focus halkası:
  outline: 3px solid var(--color-primary-500)
  outline-offset: 2px

Min genişlik: 80px (erişilebilirlik)
Min yükseklik: 36px (sm), 44px (md), 52px (lg)
```

### 12.2 Form Elemanları

```
Input durumları:
  Default:  border: 1px solid --color-neutral-300
  Hover:    border: 1px solid --color-neutral-400
  Focus:    border: 2px solid --color-primary-500
  Error:    border: 2px solid --color-danger-500
  Disabled: background --color-neutral-100, opacity 0.6
  Success:  border: 2px solid --color-success-500

Etiket pozisyonu: input üstünde, 8px boşluk
Hata mesajı: input altında, 4px boşluk, danger-500 renginde
Yardımcı metin: input altında, 4px boşluk, neutral-500 renginde
```

### 12.3 Kart

```
Padding:      24px (default), 16px (compact), 32px (spacious)
Border:       1px solid --color-neutral-200
Radius:       --radius-lg (12px)
Shadow:       --shadow-md
Hover shadow: --shadow-lg (etkileşimli kart için)

Zorunlu iç yapı:
  ┌──────────────────┐
  │ [Görsel / Medya] │ ← Opsiyonel, tam kenar-kenar
  │──────────────────│
  │ Başlık           │ ← Heading 3–4
  │ Açıklama metni   │ ← Body regular
  │ [Meta bilgi]     │ ← Küçük metin, opsiyonel
  │──────────────────│
  │ [Aksiyon alanı]  │ ← Opsiyonel footer
  └──────────────────┘
```

### 12.4 Modal

```
Overlay:      rgba(0, 0, 0, 0.5), backdrop-filter: blur(4px)
Width:        sm=400px, md=560px, lg=720px, fullscreen=100vw
Max-height:   90vh (scroll içinde)
Padding:      32px (header/body), 24px (footer)
Radius:       --radius-xl (16px)
Shadow:       --shadow-2xl

Animasyon:
  Açılış: scale(0.95) → scale(1) + opacity 0→1, 300ms ease-out
  Kapanış: scale(1) → scale(0.95) + opacity 1→0, 200ms ease-in

Erişilebilirlik:
  role="dialog", aria-modal="true", aria-labelledby
  Focus trap: modal içinde döngüsel sekme
  ESC tuşu: kapatır
  Overlay tıklama: opsiyonel kapanış (destructive modal'larda devre dışı)
```

### 12.5 Toast / Bildirim

```
Pozisyon: sağ-alt köşe (default), üst-orta (alternatif)
Genişlik:  320px (min), 480px (max)
Padding:   16px
Radius:    --radius-lg (12px)
Z-index:   9999

Süreler:
  Info / Success: 4000ms
  Warning:        6000ms
  Error:          kalıcı (manuel kapatma)

Animasyon:
  Giriş: translateX(120%) → translateX(0), 350ms ease-spring
  Çıkış: translateX(0) → translateX(120%), 250ms ease-in
```

---

## 13. Erişilebilirlik

### 13.1 Kontrast Oranları

```
Normal metin (< 18px):      min 4.5:1  (AA), 7:1 (AAA)
Büyük metin (≥ 18px bold):  min 3.0:1  (AA), 4.5:1 (AAA)
UI bileşen / grafik:        min 3.0:1  (AA)
Dekoratif element:          gereksinim yok
```

### 13.2 Klavye Navigasyonu

```
Tab sırası: DOM sırasına göre, mantıklı akış
Focus görünürlüğü: 3px solid outline, -2px offset
Tuzaklar (trap): Sadece modal ve dialog'larda

Klavye kısayolları:
  Enter/Space  : Buton, link aktifleştirme
  Escape       : Modal, dropdown kapatma
  Arrow tuşları: Select, menu navigasyonu
  Home/End     : Liste başı/sonu
```

### 13.3 ARIA Referansı

```html
<!-- Buton -->
<button aria-label="Sil" aria-disabled="false">...</button>

<!-- Açılır menü -->
<button aria-haspopup="true" aria-expanded="false" aria-controls="menu-id">
<ul id="menu-id" role="menu">
  <li role="menuitem">...</li>
</ul>

<!-- Form alanı -->
<label for="email">E-posta</label>
<input id="email" type="email" aria-describedby="email-hint email-error">
<p id="email-hint">...yardımcı metin</p>
<p id="email-error" role="alert">...hata mesajı</p>

<!-- Yükleniyor durumu -->
<button aria-busy="true" aria-label="Kaydediliyor">
  <span aria-hidden="true">⟳</span> Kaydediliyor...
</button>

<!-- Canlı bölge -->
<div aria-live="polite" aria-atomic="true">Bildirim metni</div>
```

### 13.4 Renk Bağımsızlığı

Hiçbir bilgi yalnızca renkle aktarılmamalıdır. Her renkli gösterge, yanında ilave gösterge içermelidir:

```
❌ Kırmızı border = hata (sadece renk)
✅ Kırmızı border + hata ikonu + hata metni
```

---

## 14. Dark Mode

### 14.1 Dark Mode Token'ları

```css
@media (prefers-color-scheme: dark) {
  :root {
    /* Arka planlar */
    --color-bg-default:    #0F172A;
    --color-bg-surface:    #1E293B;
    --color-bg-elevated:   #334155;

    /* Metin */
    --color-text-primary:  #F1F5F9;
    --color-text-secondary:#94A3B8;
    --color-text-disabled: #475569;

    /* Kenarlık */
    --color-border:        #334155;
    --color-border-strong: #475569;

    /* Primary (dark'ta biraz daha açık) */
    --color-interactive-default: #818CF8;
    --color-interactive-hover:   #6366F1;
  }
}
```

### 14.2 Dark Mode Kuralları

```
✅ DOĞRU
- Saf siyah (#000) yerine koyu slate (#0F172A) kullan
- Dark modda gölgeleri azalt — gerekirse renkli gölge ekle
- Dark modda görseller için brightness(0.9) filtresi uygula
- Semantic token kullan, asla hardcoded renk

❌ YANLIŞ
- Light mode rengi tersine çevirmek (#FFF → #000)
- Dark modda metin kontrast oranını düşürmek
- Pure black arka planlar (göz yorgunluğu)
```

---

## 15. Yazım & Ton

### 15.1 Ses Tonu

| Bağlam | Ton |
|--------|-----|
| Genel UI | Arkadaşça, kısa, net |
| Hata mesajı | Yardımsever, suçlamayan |
| Boş durum | Teşvik edici |
| Başarı bildirimi | Olumlu, kısa |
| Kritik uyarı | Doğrudan, açık |
| Onboarding | Sıcak, yönlendirici |

### 15.2 Metin Kuralları

```
✅ DOĞRU
- "Kaydet" değil "Değişiklikleri kaydet"
- "Hata oluştu" değil "E-posta adresi geçerli değil"
- "Emin misiniz?" değil "Bu işlem geri alınamaz. Devam etmek istiyor musunuz?"
- "Yükleniyor" değil "Fotoğraflar yükleniyor..."

❌ YANLIŞ
- Jargon ve teknik terimler (kullanıcı hedefine göre değişir)
- Ünlem işareti aşırı kullanımı (!!)
- "Lütfen", "Rica ederiz" aşırı kullanımı
- Pasif cümle yapısı: "Hata tarafından fark edildi" → "Bir hata oluştu"
```

### 15.3 Büyük Harf Kuralları

```
Başlık Case : Ana sayfa başlıkları, navigasyon öğeleri
Cümle case  : Açıklamalar, gövde metni, form etiketleri
TAMAMI      : Sadece kısa etiket ve badge'ler (maks. 3 kelime)
```

---

## 16. Token Referansı

### 16.1 Tam CSS Token Listesi

```css
/* =============================================
   DESIGN SYSTEM — GLOBAL TOKENS
   ============================================= */

:root {
  /* === RENKLER === */
  /* Primitive */
  --color-primary-50:  #EEF2FF;
  --color-primary-100: #E0E7FF;
  --color-primary-200: #C7D2FE;
  --color-primary-300: #A5B4FC;
  --color-primary-400: #818CF8;
  --color-primary-500: #6366F1;
  --color-primary-600: #4F46E5;
  --color-primary-700: #4338CA;
  --color-primary-800: #3730A3;
  --color-primary-900: #312E81;

  --color-neutral-0:    #FFFFFF;
  --color-neutral-50:   #F8FAFC;
  --color-neutral-100:  #F1F5F9;
  --color-neutral-200:  #E2E8F0;
  --color-neutral-300:  #CBD5E1;
  --color-neutral-400:  #94A3B8;
  --color-neutral-500:  #64748B;
  --color-neutral-600:  #475569;
  --color-neutral-700:  #334155;
  --color-neutral-800:  #1E293B;
  --color-neutral-900:  #0F172A;

  --color-success-500: #22C55E;
  --color-warning-500: #F59E0B;
  --color-danger-500:  #EF4444;
  --color-info-500:    #3B82F6;

  /* Semantic */
  --color-bg-default:           var(--color-neutral-50);
  --color-bg-surface:           var(--color-neutral-0);
  --color-bg-elevated:          var(--color-neutral-0);
  --color-bg-inverse:           var(--color-neutral-900);
  --color-border:               var(--color-neutral-200);
  --color-border-strong:        var(--color-neutral-300);
  --color-text-primary:         var(--color-neutral-800);
  --color-text-secondary:       var(--color-neutral-500);
  --color-text-disabled:        var(--color-neutral-400);
  --color-text-inverse:         var(--color-neutral-0);
  --color-interactive-default:  var(--color-primary-500);
  --color-interactive-hover:    var(--color-primary-600);
  --color-interactive-active:   var(--color-primary-700);

  /* === TİPOGRAFİ === */
  --font-display:    'Plus Jakarta Sans', sans-serif;
  --font-body:       'Inter', sans-serif;
  --font-mono:       'JetBrains Mono', monospace;

  --text-xs:   0.6875rem;
  --text-sm:   0.8125rem;
  --text-base: 0.9375rem;
  --text-md:   1.0625rem;
  --text-lg:   1.25rem;
  --text-xl:   1.5rem;
  --text-2xl:  1.875rem;
  --text-3xl:  2.25rem;
  --text-4xl:  3rem;
  --text-5xl:  3.75rem;

  --font-regular:   400;
  --font-medium:    500;
  --font-semibold:  600;
  --font-bold:      700;
  --font-extrabold: 800;

  --leading-tight:   1.2;
  --leading-snug:    1.35;
  --leading-normal:  1.5;
  --leading-relaxed: 1.65;

  /* === BOŞLUK === */
  --space-1:  0.25rem;
  --space-2:  0.5rem;
  --space-3:  0.75rem;
  --space-4:  1rem;
  --space-5:  1.25rem;
  --space-6:  1.5rem;
  --space-8:  2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;
  --space-24: 6rem;
  --space-32: 8rem;

  /* === KENARLARI === */
  --radius-none: 0;
  --radius-sm:   4px;
  --radius-md:   8px;
  --radius-lg:   12px;
  --radius-xl:   16px;
  --radius-2xl:  24px;
  --radius-full: 9999px;

  /* === GÖLGELER === */
  --shadow-sm:  0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md:  0 4px 6px -1px rgb(0 0 0 / 0.07), 0 2px 4px -2px rgb(0 0 0 / 0.05);
  --shadow-lg:  0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.05);
  --shadow-xl:  0 20px 25px -5px rgb(0 0 0 / 0.08), 0 8px 10px -6px rgb(0 0 0 / 0.05);
  --shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.2);
  --shadow-primary: 0 4px 14px 0 rgb(99 102 241 / 0.3);

  /* === ANİMASYON === */
  --duration-fast:    100ms;
  --duration-normal:  200ms;
  --duration-slow:    350ms;
  --duration-slower:  500ms;
  --ease-in:          cubic-bezier(0.4, 0, 1, 1);
  --ease-out:         cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out:      cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring:      cubic-bezier(0.175, 0.885, 0.32, 1.275);

  /* === Z-INDEX === */
  --z-below:    -1;
  --z-base:      0;
  --z-raised:   10;
  --z-dropdown: 100;
  --z-sticky:   200;
  --z-overlay:  300;
  --z-modal:    400;
  --z-toast:    500;
  --z-tooltip:  600;
}
```

---

## Sürüm Geçmişi

| Versiyon | Tarih | Değişiklik |
|----------|-------|-----------|
| 1.0.0 | 2026-04-28 | İlk yayın |

---

*Bu döküman yaşayan bir belgedir. Bileşen eklemeleri ve token güncellemeleri için pull request açın.*
