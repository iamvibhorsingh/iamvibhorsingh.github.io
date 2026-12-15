/**
 * Hyperbolic {p, q} tessellation presets and shader motif definitions for the Escher Lab.
 * Every preset satisfies the hyperbolic condition 1/p + 1/q < 1/2.
 */

(() => {
  'use strict';
  const HC = (globalThis.HyperbolicCosmos = globalThis.HyperbolicCosmos || {});
  HC.data = HC.data || {};

  const ESCHER_MOTIFS = [
  { id: 0, label: 'Astrolabe' },
  { id: 1, label: 'Stained Glass' },
  { id: 2, label: 'Horocycles' }
];

const ESCHER_PRESETS = [
  {
    id: '7-3',
    p: 7,
    q: 3,
    name: '{7, 3} Heptagonal',
    subtitle: 'Classic Escher Circle Limit lattice (3 heptagons per vertex)',
    defaultMotif: 1,
    fact: 'Each regular heptagon has 120° corners (840° total vs. 900° in Euclidean space), leaving a π/3 angular defect; its (2, 3, 7) Schwarz triangle has the smallest possible area π/42 in ℍ².',
    palette: {
      tileA: [0.06, 0.14, 0.25],
      tileB: [0.22, 0.12, 0.08],
      edge: [0.41, 0.88, 1.0],
      accent: '#68e0ff'
    }
  },
  {
    id: '5-4',
    p: 5,
    q: 4,
    name: '{5, 4} Right-Angled',
    subtitle: 'Four regular pentagons meeting at orthogonal 90° corners',
    defaultMotif: 1,
    fact: 'Four regular pentagons meet cleanly at 90° corners (450° total vs. 540° Euclidean), yielding an area of π/2 per tile; right-angled pentagons tile the building blocks of hyperbolic pants decompositions.',
    palette: {
      tileA: [0.08, 0.16, 0.22],
      tileB: [0.16, 0.09, 0.26],
      edge: [0.96, 0.76, 0.36],
      accent: '#f4c15d'
    }
  },
  {
    id: '8-3',
    p: 8,
    q: 3,
    name: '{8, 3} Octagonal',
    subtitle: 'Genus-2 surface fundamental domain tiling',
    defaultMotif: 1,
    fact: 'Three regular octagons meet at every vertex with 120° corners (960° total vs. 1080° Euclidean), producing a 2π/3 angular defect and an exponential boundary growth rate matching classic octagonal Riemann surfaces.',
    palette: {
      tileA: [0.05, 0.15, 0.18],
      tileB: [0.19, 0.07, 0.15],
      edge: [0.37, 0.92, 0.83],
      accent: '#5eead4'
    }
  },
  {
    id: '6-4',
    p: 6,
    q: 4,
    name: '{6, 4} Hexagonal',
    subtitle: 'Four hexagons around each saddle vertex',
    defaultMotif: 2,
    fact: 'Right-angled regular hexagons (6 × 90° = 540° vs. 720° Euclidean) pack four to a vertex with an area of π each, curving flat honeycomb geometry into an infinite saddle lattice.',
    palette: {
      tileA: [0.07, 0.11, 0.24],
      tileB: [0.06, 0.20, 0.19],
      edge: [0.51, 0.78, 1.0],
      accent: '#60a5fa'
    }
  },
  {
    id: '3-7',
    p: 3,
    q: 7,
    name: '{3, 7} Klein Quartic',
    subtitle: 'Dual of {7, 3}: 7 equilateral triangles per vertex (Hurwitz)',
    defaultMotif: 1,
    fact: 'Dual to {7, 3}, seven hyperbolic triangles with ~51.43° angles meet at each vertex (area π/7); 56 triangles wrap into Felix Klein’s genus-3 quartic, saturating Hurwitz’s 84(g − 1) = 168 symmetry bound.',
    palette: {
      tileA: [0.17, 0.08, 0.22],
      tileB: [0.07, 0.16, 0.26],
      edge: [0.96, 0.45, 0.71],
      accent: '#f472b6'
    }
  },
  {
    id: '4-5',
    p: 4,
    q: 5,
    name: '{4, 5} Square Limit',
    subtitle: 'Escher Square Limit cousin: five squares meeting at 72°',
    defaultMotif: 2,
    fact: 'Five hyperbolic squares meet around every vertex with 72° corners (288° total vs. 360° Euclidean, area 2π/5), echoing the boundary-shrinking tessellation logic of M. C. Escher’s Square Limit.',
    palette: {
      tileA: [0.10, 0.14, 0.10],
      tileB: [0.08, 0.13, 0.24],
      edge: [0.64, 0.90, 0.21],
      accent: '#a3e635'
    }
  }
];

  HC.data.ESCHER_MOTIFS = ESCHER_MOTIFS;
  HC.data.ESCHER_PRESETS = ESCHER_PRESETS;
})();
