/* ═══════════════════════════════════════════════════
   Icons.jsx — Custom Attractive SVG Vector Icons
   Zero system emojis, replaced with premium, scalable SVG icons
   ═══════════════════════════════════════════════════ */

// Hospital Medical Icon
export function IconHospital({ size = 28, color = "#E55B49" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 21V5C4 3.89543 4.89543 3 6 3H18C19.1046 3 20 3.89543 20 5V21" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M9 21V16C9 15.4477 9.44772 15 10 15H14C14.5523 15 15 15.4477 15 16V21" stroke={color} strokeWidth="2" />
      <path d="M12 7V11M10 9H14" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M2 21H22" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// Internet / Globe Network Icon
export function IconInternet({ size = 28, color = "#3B82F6" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" />
      <ellipse cx="12" cy="12" rx="4" ry="9" stroke={color} strokeWidth="2" />
      <path d="M3.6 9H20.4M3.6 15H20.4" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// Family Unit Icon
export function IconFamily({ size = 28, color = "#E55B49" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12Z" stroke={color} strokeWidth="2" />
      <path d="M6 21V19C6 16.7909 7.79086 15 10 15H14C16.2091 15 18 16.7909 18 19V21" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <circle cx="5" cy="10" r="2" stroke={color} strokeWidth="1.5" />
      <circle cx="19" cy="10" r="2" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

// Sparkles / Star Icon
export function IconSparkles({ size = 24, color = "#FFA08F" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill={color} />
      <path d="M19 2L20.2 5.8L24 7L20.2 8.2L19 12L17.8 8.2L14 7L17.8 5.8L19 2Z" fill={color} opacity="0.7" />
    </svg>
  );
}

// Flower / Lotus Emblem Icon
export function IconFlower({ size = 24, color = "#E55B49" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 21C12 21 7 17 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12C17 17 12 21 12 21Z" fill={color} opacity="0.8" />
      <path d="M12 21C12 21 3 15 3 10C3 7.23858 5.23858 5 8 5C10.7614 5 12 8 12 8C12 8 13.2386 5 16 5C18.7614 5 21 7.23858 21 10C21 15 12 21 12 21Z" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

// Heart Icon
export function IconHeart({ size = 22, color = "#E55B49" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" fill={color} />
    </svg>
  );
}

// Vision / Sunrise Horizon Icon
export function IconVision({ size = 28, color = "#E55B49" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 5V2M5 8L3 6M19 8L21 6M12 18A6 6 0 0 0 18 12H6A6 6 0 0 0 12 18ZM2 18H22" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// Mission / Compass Icon
export function IconMission({ size = 28, color = "#E55B49" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill={color} />
    </svg>
  );
}

// Shield Evidence Icon
export function IconShield({ size = 26, color = "#E55B49" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L4 5V11C4 16.55 7.4 21.74 12 23C16.6 21.74 20 16.55 20 11V5L12 2Z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
      <path d="M9 12L11 14L15 10" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Infinity Continuity Icon
export function IconInfinity({ size = 26, color = "#E55B49" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18.17 6.17C16.92 6.17 15.7 6.78 14.65 7.9L12 10.74L9.35 7.9C8.3 6.78 7.08 6.17 5.83 6.17C3.16 6.17 1 8.33 1 11C1 13.67 3.16 15.83 5.83 15.83C7.08 15.83 8.3 15.22 9.35 14.1L12 11.26L14.65 14.1C15.7 15.22 16.92 15.83 18.17 15.83C20.84 15.83 23 13.67 23 11C23 8.33 20.84 6.17 18.17 6.17Z" stroke={color} strokeWidth="2" />
    </svg>
  );
}

// Chat / Judgment Free Icon
export function IconChat({ size = 26, color = "#E55B49" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 11.5C21 16.1944 16.9706 20 12 20C10.5 20 9.07 19.65 7.8 19.02L3 20.5L4.5 16.1C3.55 14.78 3 13.2 3 11.5C3 6.80558 7.02944 3 12 3C16.9706 3 21 6.80558 21 11.5Z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
