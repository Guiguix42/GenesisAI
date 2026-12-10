// Shared by the configurator and the companion app (app.html?color=<name>&arm=<id>)
// icon: SVG shapes on a 24x24 grid
export const ARMS = [
  { id: 'Arm_Hand', name: 'Standard hand',
    icon: '<path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V11m0-5.5v-1a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V12m0-2.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-4.9-2.5l-3.3-3.9a1.5 1.5 0 0 1 2.4-1.8L8 14.5"/>' },
  { id: 'Arm_Drilling', name: 'Drilling',
    icon: '<rect x="3" y="7" width="11" height="6" rx="1.5"/><path d="M6 13v6h4v-6M14 8.5h2.5v3H14M16.5 10H22"/>' },
  { id: 'Arm_Wall_Smoothing', name: 'Wall smoothing',
    icon: '<path d="M12 3v7M5 10h14l-1.5 10h-11z"/>' },
  { id: 'Arm_Painting', name: 'Painting',
    icon: '<rect x="4" y="3.5" width="14" height="5.5" rx="1.5"/><path d="M18 6.25h2.5v5.25H12V21"/>' },
  { id: 'Arm_Pick_Place', name: 'Pick & place',
    icon: '<path d="M12 3v4M6 7h12M6 7v5l2.5 2.5V20M18 7v5l-2.5 2.5V20"/><rect x="9.5" y="14.5" width="5" height="5"/>' },
  { id: 'Arm_Surface_Cleaning', name: 'Surface cleaning',
    icon: '<path d="M12 3v4"/><rect x="5" y="7" width="14" height="4" rx="1.5"/><path d="M7 11v8M10.3 11v9.5M13.7 11v9.5M17 11v8"/>' },
  { id: 'Arm_Vacuum_Handling', name: 'Vacuum handling',
    icon: '<path d="M12 3v4M5 7h14M5 7v6.5M12 7v6.5M19 7v6.5M2 17a3 3 0 0 1 6 0zM9 17a3 3 0 0 1 6 0zM16 17a3 3 0 0 1 6 0z"/>' },
];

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
