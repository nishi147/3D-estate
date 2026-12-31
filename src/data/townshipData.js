// Complete masterplan data for Veridia Grand Estates

export const BLOCK_INFO = {
  A: {
    id: 'A',
    name: 'Block A — Sovereign Villas',
    tagline: 'Ultra-private northwest enclave with mature canopy gardens',
    bounds: { x: -85, z: -61, width: 88, depth: 98 },
    cameraPos: [-122, 46, -15],
    cameraTarget: [-85, 0, -61],
    accent: '#cfa047',
    highlights: ['10 Corner & Garden Plots', 'Private Pocket Park & Gazebo', '24m Tree-Lined Avenue'],
  },
  B: {
    id: 'B',
    name: 'Block B — Botanical Enclave',
    tagline: 'Sunlit northeast residences overlooking the central water gardens',
    bounds: { x: 85, z: -61, width: 88, depth: 98 },
    cameraPos: [122, 46, -15],
    cameraTarget: [85, 0, -61],
    accent: '#34d399',
    highlights: ['10 Waterfront-Adjacent Plots', 'Botanical Meditation Lawn', 'Clubhouse Direct Walkway'],
  },
  C: {
    id: 'C',
    name: 'Block C — Heritage Courtyard',
    tagline: 'Family-centric southwest sector with children’s play park & jogging loop',
    bounds: { x: -85, z: 59, width: 88, depth: 94 },
    cameraPos: [-122, 46, 102],
    cameraTarget: [-85, 0, 59],
    accent: '#60a5fa',
    highlights: ['8 Spacious Villa Plots', 'Dedicated Kids Play Arena', '1.2 km Rubberized Jogging Track'],
  },
  D: {
    id: 'D',
    name: 'Block D — Promenade Residences',
    tagline: 'Vibrant southeast district with boutique high-street & café plaza',
    bounds: { x: 85, z: 59, width: 88, depth: 94 },
    cameraPos: [122, 46, 102],
    cameraTarget: [85, 0, 59],
    accent: '#f59e0b',
    highlights: ['8 Prime Boulevard Plots', 'Retail & Café Promenade', 'EV-Ready Visitor Parking'],
  },
};

export const CAMERA_PRESETS = {
  introAerial: {
    pos: [0, 74, 215],
    target: [0, 4, 40],
  },
  gateApproach: {
    pos: [0, 14, 162],
    target: [0, 5, 110],
  },
  townshipAerial: {
    pos: [95, 112, 138],
    target: [0, 0, -5],
  },
  masterPlanTop: {
    pos: [0, 195, 18],
    target: [0, 0, 0],
  },
  clubhouse: {
    pos: [40, 26, -24],
    target: [0, 3, -64],
  },
  walkthrough: {
    pos: [0, 2.4, 108],
    target: [0, 2.2, 20],
  },
  groundPark: {
    pos: [-18, 2.4, 22],
    target: [8, 2.2, -10],
  },
};

// Generate realistic, deterministic residential plots across Blocks A, B, C, D
function buildPlots() {
  const plots = [];

  const configs = [
    // Block A: 2 rows x 5 columns in NW (-122 to -48, -102 to -22)
    { block: 'A', cols: [-114, -95, -76, -57], rows: [-94, -68, -32], skip: [[1, 2], [2, 2]] },
    // Block B: 2 rows x 5 columns in NE (+48 to +122, -102 to -22)
    { block: 'B', cols: [57, 76, 95, 114], rows: [-94, -68, -32], skip: [[1, 2], [2, 2]] },
    // Block C: SW (-122 to -48, +22 to +98) - bottom-left reserved for Kids Play Park
    { block: 'C', cols: [-114, -95, -76, -57], rows: [28, 56, 86], skip: [[0, 2], [1, 2]] },
    // Block D: SE (+48 to +122, +22 to +98) - bottom-right reserved for Commercial Plaza
    { block: 'D', cols: [57, 76, 95, 114], rows: [28, 56, 86], skip: [[2, 2], [3, 2]] },
  ];

  const statuses = ['Available', 'Available', 'Booked', 'Sold', 'Available', 'Booked', 'Available', 'Sold', 'Available', 'Available'];
  const villaStyles = [
    { key: 'cantileverLouvre', label: 'The Cantilever Louvre Villa' },
    { key: 'grandPortico', label: 'Grand Portico Residence' },
    { key: 'courtyardPool', label: 'Serenity Courtyard Villa' },
    { key: 'terracePavilion', label: 'Sky-Terrace Pavilion Villa' },
    { key: 'slopedContemporary', label: 'Contemporary Slate Villa' },
  ];
  const colorPalettes = [
    { primary: '#f3ede2', secondary: '#dcd2c0', trim: '#2c3239', wood: '#8a5634' },
    { primary: '#ede4d3', secondary: '#c9bba4', trim: '#1f252b', wood: '#704427' },
    { primary: '#f7f4ee', secondary: '#d4cab8', trim: '#3b3530', wood: '#9b643b' },
    { primary: '#e6dfd3', secondary: '#b8ad9b', trim: '#252b31', wood: '#7b4e2d' },
  ];
  const facingMap = { A: 'East / Park', B: 'West / Lake', C: 'North / Garden', D: 'South / Boulevard' };

  configs.forEach((cfg) => {
    let idx = 1;
    cfg.rows.forEach((z, rIdx) => {
      cfg.cols.forEach((x, cIdx) => {
        const isSkipped = cfg.skip.some(([sc, sr]) => sc === cIdx && sr === rIdx);
        if (isSkipped) return;

        const plotNum = `${cfg.block}-${String(idx).padStart(2, '0')}`;
        const status = statuses[(idx + cfg.block.charCodeAt(0)) % statuses.length];
        const isCorner = cIdx === 0 || cIdx === cfg.cols.length - 1;
        const width = isCorner ? 16 : 15;
        const depth = 20;
        const areaSqFt = width * depth * 10.764; // ~3,200 - 3,450 sq ft
        const priceCr = (2.45 + (isCorner ? 0.35 : 0) + (idx % 3) * 0.18).toFixed(2);
        const hasVilla = status === 'Sold' || status === 'Booked' || idx % 2 === 0;
        const styleObj = villaStyles[(idx + rIdx + cfg.block.charCodeAt(0)) % villaStyles.length];
        const palette = colorPalettes[(idx + cIdx) % colorPalettes.length];
        const rotationY = z < 0 ? (rIdx === 0 ? 0 : Math.PI) : rIdx === 0 ? Math.PI : 0;

        plots.push({
          id: plotNum,
          block: cfg.block,
          plotNumber: plotNum,
          position: [x, 0, z],
          width,
          depth,
          dimensions: `${width}m × ${depth}m`,
          areaSqFt: Math.round(areaSqFt),
          areaSqM: width * depth,
          status,
          price: `$${(Number(priceCr) * 320).toFixed(0)},000`,
          priceNumeric: Number(priceCr),
          facing: facingMap[cfg.block],
          hasVilla,
          villaStyle: styleObj.key,
          villaStyleLabel: styleObj.label,
          palette,
          hasParkedCar: hasVilla && idx % 3 !== 0,
          rotationY,
          isCorner,
        });
        idx++;
      });
    });
  });

  return plots;
}

export const PLOTS_DATA = buildPlots();

export const AMENITIES_DATA = [
  {
    id: 'clubhouse',
    name: 'The Aurelia Clubhouse & Infinity Pool',
    category: 'Leisure & Wellness',
    position: [0, 0, -64],
    cameraPos: [38, 24, -26],
    cameraTarget: [0, 3, -64],
    description: '28,000 sq.ft resort clubhouse with temperature-controlled lagoon pool, spa, fitness studio & sky lounge.',
  },
  {
    id: 'central-park',
    name: 'Emerald Central Park & Serenity Lake',
    category: 'Nature & Landscape',
    position: [0, 0, 0],
    cameraPos: [34, 26, 36],
    cameraTarget: [0, 0, 0],
    description: '4.5-acre central ecological park featuring a mirror lake, wooden boardwalks, amphitheater lawn & botanical trails.',
  },
  {
    id: 'kids-play',
    name: 'Adventure Kids Play Arena',
    category: 'Family & Recreation',
    position: [-104, 0, 86],
    cameraPos: [-126, 20, 114],
    cameraTarget: [-104, 1, 86],
    description: 'Safe EPDM-cushioned play zone with multi-activity climbing towers, swings, slides & shaded parent seating.',
  },
  {
    id: 'commercial',
    name: 'Veridia High-Street & Café Plaza',
    category: 'Retail & Convenience',
    position: [104, 0, 86],
    cameraPos: [130, 22, 115],
    cameraTarget: [104, 3, 86],
    description: 'Curated boutique retail, artisan bakery, organic grocer, pharmacy & EV-charging visitor parking.',
  },
];
