// Shared by the configurator and the companion app (app.html?color=<name>)
export const COLORS = [
  { name: 'White', hex: '#f0f0f0' },
  { name: 'Red', hex: '#c8102e' },
  { name: 'Green', hex: '#1f8a4c' },
  { name: 'Blue', hex: '#1e5aa8' },
  { name: 'Black', hex: '#1b1c1e' },
  { name: 'Yellow', hex: '#f2c200' },
  // Livery: brand colour plus logo decals (neutral, fictional brand mark)
  // body: deeper than the swatch so the soft lighting renders it close to the brand green
  { name: 'Brand', hex: '#00704a', body: '#004a30', logo: './liveries/brand-logo.png' },
];

// Logo decals sit just in front of the flat front faces (robot faces +Z): [node, size, x, y, z]
export const LOGO_DECALS = [
  ['Head', 0.15, 0, 0.22, 0.0665],
  ['Torso_Lower', 0.11, 0, 0.27, 0.0515],
];
