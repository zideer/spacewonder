/**
 * SpaceWonder 图标系统
 * 统一 24×24 线性图标，stroke 使用 currentColor，保证颜色对比与可缩放。
 */

const P = {
  home: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  globe:
    '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5S14.4 18.2 12 20.5c-2.4-2.3-3.6-5.2-3.6-8.5S9.6 5.8 12 3.5z"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  sun:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.2 5.2l1.9 1.9M16.9 16.9l1.9 1.9M18.8 5.2l-1.9 1.9M7.1 16.9l-1.9 1.9"/>',
  planet: '<circle cx="12" cy="12" r="5.5"/><ellipse cx="12" cy="12" rx="10" ry="3.6" transform="rotate(-20 12 12)"/>',
  star: '<path d="m12 3.2 2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.5l6-.8z"/>',
  galaxy:
    '<path d="M12 3c5 0 8 3.4 8 7.4 0 3.2-2.3 5.6-5.2 5.6-2.4 0-4.2-1.7-4.2-3.9 0-1.8 1.3-3.1 3-3.1 1.3 0 2.3.9 2.3 2.1"/><path d="M12 21c-5 0-8-3.4-8-7.4 0-3.2 2.3-5.6 5.2-5.6"/>',
  blackhole:
    '<circle cx="12" cy="12" r="3.2"/><ellipse cx="12" cy="12" rx="9.5" ry="3.4" transform="rotate(-18 12 12)"/><path d="M5.5 8.4A9.8 9.8 0 0 0 3 12M18.5 15.6A9.8 9.8 0 0 0 21 12"/>',
  rocket:
    '<path d="M13.5 3.5c3.6 1 6 5.4 6 9.7 0 3-1.3 5.7-3.4 7.3l-2.4-3.8-2.6-2.6-3.8-2.4C8.9 9.5 11 5.2 13.5 3.5z"/><circle cx="15" cy="9.5" r="1.9"/><path d="M8.9 13.4 5 15.6l1.8 3.6 3.6-1.8M10.6 17.2l1.9 3.4-3 1.4-1.8-3.6"/>',
  satellite:
    '<rect x="9" y="9" width="6" height="6" rx="1.2"/><path d="m9 9-3-3M15 15l3 3M4 6l2-2M18 20l2-2"/><rect x="2.5" y="7" width="5" height="10" rx="1" transform="rotate(-45 5 12)"/><rect x="16.5" y="7" width="5" height="10" rx="1" transform="rotate(45 19 12)"/>',
  telescope:
    '<path d="m4 13 14.5-6 2 4.6L6 17.6z"/><path d="m8.5 16.4-2 4.1M13 20.5H6M4.5 14.8 3 20.5"/><circle cx="17.5" cy="9" r="1.3"/>',
  alien: '<path d="M12 3.5c4 0 7 3.3 7 7.6 0 4.6-3 6.6-4.4 8.2-.6.7-1.4 1.2-2.6 1.2s-2-.5-2.6-1.2C8 17.7 5 15.7 5 11.1 5 6.8 8 3.5 12 3.5z"/><circle cx="9.4" cy="11" r="1.3"/><circle cx="14.6" cy="11" r="1.3"/>',
  astronaut:
    '<circle cx="12" cy="8.5" r="4.5"/><path d="M8 17.5c0-2.6 1.8-4.2 4-4.2s4 1.6 4 4.2v3H8z"/><path d="M9 6.8c.7-.9 1.8-1.4 3-1.4s2.3.5 3 1.4"/>',
  rocketlaunch:
    '<path d="M12 3c2.6 2.4 4 5.6 4 9v3H8v-3c0-3.4 1.4-6.6 4-9z"/><circle cx="12" cy="9" r="1.6"/><path d="M8 15 5 18v2l3-1M16 15l3 3v2l-3-1M10 19.5 9 22M14 19.5l1 2.5"/>',
  orbit:
    '<circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="9" ry="4.2"/><ellipse cx="12" cy="12" rx="4.2" ry="9" opacity=".35"/>',
  scale:
    '<path d="M4 20h16M6 20V9M18 20V6M12 20v-7"/><path d="M3.5 9h5M15.5 6h5M9.5 13h5"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 18.5V5.5M8 7.5h8M8 11h5"/>',
  bookopen: '<path d="M12 6.5C10.4 5.2 8.3 4.5 5 4.5v13c3.3 0 5.4.7 7 2 1.6-1.3 3.7-2 7-2v-13c-3.3 0-5.4.7-7 2z"/><path d="M12 6.5v13"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4.5 4.5"/>',
  heart: '<path d="M12 20s-7.5-4.3-7.5-9.5A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 3.2C19.5 15.7 12 20 12 20z"/>',
  bookmark: '<path d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4-6.5 4v-16a1 1 0 0 1 1-1z"/>',
  check: '<path d="m4.5 12.5 5 5 10-11"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'chevron-right': '<path d="m9 6 6 6-6 6"/>',
  'arrow-right': '<path d="M4 12h15M13 6l6 6-6 6"/>',
  'arrow-up': '<path d="M12 20V4M6 10l6-6 6 6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.5l3.5 2"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.7-3.4 3.6-5.2 7-5.2s6.3 1.8 7 5.2"/>',
  users:
    '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19.5c.6-3 3-4.6 6-4.6s5.4 1.6 6 4.6"/><path d="M16 5.6a3.2 3.2 0 0 1 0 6.2M17.5 15.2c2 .5 3.4 1.9 3.8 4.3"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v6M12 7.6v.6"/>',
  shield: '<path d="M12 3 5 5.6v5.6c0 4.4 2.9 7.6 7 9.8 4.1-2.2 7-5.4 7-9.8V5.6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.4"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.4"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.4"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.4"/>',
  play: '<path d="M8 5.5v13l10-6.5z"/>',
  pause: '<path d="M9 5.5v13M15 5.5v13"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4.5V10h-5.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  spark: '<path d="m12 3 1.8 4.8L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.7z"/><path d="M18 16.5 19 19l2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z"/>',
  flag: '<path d="M6 21V4h9l-1.2 3.4L15 11H6"/><path d="M6 4v17"/>',
  telescope2:
    '<path d="M12 12.5 4 9.5l1.4-3.6 8 3zM12 12.5l8-3-1.4-3.6-8 3z"/><path d="M12 12.5V21M8 21h8"/>',
  earth: '<circle cx="12" cy="12" r="8.5"/><path d="M5 10c2 1.6 4 1.4 5.4.3 1.5-1.2 2.8-1 4.1.2 1 .9 2.4 1.2 4.5.6M4 15c1.6-.7 3.4-.5 4.6.6 1 1 2.6 1.4 4.4.5 1.4-.7 2.6-.6 3.8.3"/>',
  weight: '<path d="M6 7h12l2.5 12.5H3.5z"/><circle cx="12" cy="10.5" r="2.2"/><path d="M9.5 7a2.5 2.5 0 0 1 5 0"/>',
  ruler: '<path d="m3 16 13-13 5 5L8 21z"/><path d="m7 12 2 2M10.5 8.5l2 2M14 5l2 2"/>',
  light: '<path d="M9 3.5h6l-1.5 5.2c2 1 3 2.6 3 4.8A4.5 4.5 0 0 1 12 18a4.5 4.5 0 0 1-4.5-4.5c0-2.2 1-3.8 3-4.8z"/><path d="M9.5 20.5h5"/>',
  quiz: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.2a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2-2.4 3.6M12 17.2v.3"/>',
  trophy: '<path d="M8 4h8v5.5a4 4 0 0 1-8 0z"/><path d="M8 5.5H5v2a3 3 0 0 0 3 3M16 5.5h3v2a3 3 0 0 1-3 3M12 13.5V18M8.5 20.5h7"/>',
  calendar: '<rect x="3.5" y="5.5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3.5v4M16 3.5v4"/>',
  palette: '<path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.6 0 2.2-1 2.2-2 0-.7-.4-1.2-.4-1.9 0-1 .8-1.7 1.9-1.7H18a3 3 0 0 0 3-3.1C21 6.6 17 3.5 12 3.5z"/><circle cx="8" cy="9" r="1.1"/><circle cx="12" cy="7" r="1.1"/><circle cx="7.5" cy="13.5" r="1.1"/>',
  download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>',
  wand: '<path d="M5 19 15 9M13 5l1.2 2.6L17 8.8l-2.8 1.2L13 12.6l-1.2-2.6L9 8.8l2.8-1.2z"/><path d="M18 14.5 18.8 16l1.5.8-1.5.8-.8 1.5-.8-1.5-1.5-.8 1.5-.8z"/>',
  folder: '<path d="M3.5 6.5A1.5 1.5 0 0 1 5 5h4l2 2.5h8a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18z"/>',
  log: '<path d="M5 3.5h10l4 4v13H5z"/><path d="M15 3.5v4h4M8.5 12h7M8.5 15.5h7M8.5 8.5h2"/>',
  telescope3:
    '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M6.7 6.7l2.1 2.1M15.2 15.2l2.1 2.1M17.3 6.7l-2.1 2.1M8.8 15.2l-2.1 2.1"/>',
  wave: '<path d="M3 12c1.5-4 3-4 4.5 0s3 4 4.5 0 3-4 4.5 0 3 4 4.5 0"/>',
  atom: '<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(90 12 12)"/>',
  station:
    '<rect x="8.5" y="8.5" width="7" height="7" rx="1.5"/><path d="M4 8.5h4.5M4 15.5h4.5M15.5 8.5H20M15.5 15.5H20M11 5.5v3M13 15.5v3"/><rect x="2.5" y="7" width="3" height="10" rx="1"/><rect x="18.5" y="7" width="3" height="10" rx="1"/>',
  rover:
    '<rect x="5" y="9" width="14" height="7" rx="2"/><circle cx="8.5" cy="19" r="2.2"/><circle cx="15.5" cy="19" r="2.2"/><path d="M9 9V6h6v3M12 6V3.5"/>',
  rocket2:
    '<path d="M9.5 4.5C11 3.2 12 3 12 3s1 .2 2.5 1.5c2 1.8 3 5 3 8.5v3l-5.5 3.5L6.5 16v-3c0-3.5 1-6.7 3-8.5z"/><circle cx="12" cy="10" r="1.8"/><path d="M6.5 13 3.5 16l1 4 3.5-2.5M17.5 13l3 3-1 4-3.5-2.5"/>',
  milk: '<path d="M5 18c0-6 3-11 7-14 4 3 7 8 7 14"/><path d="M8 18c0-4 1.8-7.6 4-9.8 2.2 2.2 4 5.8 4 9.8M3 18h18M3 21h18"/>',
};

export function icon(name, o = {}) {
  const path = P[name] || P.spark;
  const size = o.size || 20;
  const cls = o.cls ? ` icon--${o.cls}` : '';
  return `<svg class="icon${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.weight || 1.7}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
}

export const iconNames = Object.keys(P);
