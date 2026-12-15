/**
 * Hyperbolic universe layout builders for hierarchical trees (Lamping-Rao)
 * and discrete Coxeter {p, q} tessellations.
 * Pure ESM module with zero DOM or CDN dependencies.
 */

(() => {
  'use strict';
  const HC = (globalThis.HyperbolicCosmos = globalThis.HyperbolicCosmos || {});
  const {
    IDENTITY_CAM,
    cAbs,
    cAdd,
    cConj,
    cDiv,
    cMul,
    cSub,
    clampDisk,
    composeMobius,
    coxeterParams,
    hexToRgb01,
    hypDistance,
    mobiusApply,
    mobiusInverse,
    mobiusTranslate,
  } = HC.math;

const TREE_CLAMP_R = 0.9915;
const ESCHER_MAX_VERTICES = 600;
const ESCHER_MAX_RADIUS = 0.96;
const SPATIAL_GRID_SCALE = 400;
const SPATIAL_DEDUP_EPS = 1e-3;

function toRgb01(color, fallbackHex) {
  if (Array.isArray(color) && color.length >= 3) {
    return [
      Math.max(0, Math.min(1, Number(color[0]) || 0)),
      Math.max(0, Math.min(1, Number(color[1]) || 0)),
      Math.max(0, Math.min(1, Number(color[2]) || 0)),
    ];
  }
  if (typeof color === 'string') {
    return hexToRgb01(color);
  }
  return hexToRgb01(fallbackHex);
}

function parsePaletteColors(palette) {
  if (Array.isArray(palette)) {
    return [
      toRgb01(palette[0], '#102446'),
      toRgb01(palette[1], '#1f1642'),
      toRgb01(palette[2], '#38bdf8'),
    ];
  }
  if (palette && typeof palette === 'object') {
    return [
      toRgb01(palette.tileA, '#102446'),
      toRgb01(palette.tileB, '#1f1642'),
      toRgb01(palette.edge ?? palette.accent, '#38bdf8'),
    ];
  }
  return [
    hexToRgb01('#102446'),
    hexToRgb01('#1f1642'),
    hexToRgb01('#38bdf8'),
  ];
}

function mixRgb(a, b, t) {
  const s = Math.max(0, Math.min(1, t));
  return [
    a[0] + (b[0] - a[0]) * s,
    a[1] + (b[1] - a[1]) * s,
    a[2] + (b[2] - a[2]) * s,
  ];
}

function rgbToHex([r, g, b]) {
  const toHex = (v) =>
    Math.max(0, Math.min(255, Math.round(v * 255)))
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * Compute maximum safe forward half-angle beta in a child's local frame
 * at hyperbolic distance d from its parent, given parent wedge half-angle alpha.
 * Guarantees child subtrees remain strictly inside parent's sector (zero crossings).
 */
function safeChildHalfWedge(alpha, d) {
  const effectiveAlpha = Math.min(0.49 * Math.PI, Math.max(0.015, alpha));
  const A = Math.cos(effectiveAlpha);
  const B = Math.sin(effectiveAlpha) * Math.cosh(d);
  const R = Math.hypot(A, B);
  const psi = Math.atan2(B, A);
  const beta = psi + Math.acos(Math.min(1, 1 / Math.max(1, R)));
  return Math.min(0.82 * Math.PI, beta * 0.92);
}

/**
 * Build a planar hyperbolic tree universe using Lamping-Rao Möbius frames.
 * @param {object} datasetSpec
 */
function buildTreeUniverse(datasetSpec) {
  const palette = datasetSpec.palette || {};
  const tour = datasetSpec.tour || [];
  const tourSet = new Set(
    tour.map((item) => (typeof item === 'string' ? item : item?.id ?? item?.nodeId))
  );

  const nodes = [];
  const nodeById = new Map();
  let maxDepth = 0;

  function cloneMeasure(raw, parent, depth) {
    const index = nodes.length;
    const id = raw.id != null ? String(raw.id) : `node-${index}`;
    const clade = raw.clade || parent?.clade || 'root';
    const colorHex = palette[clade] || palette.default || '#7dd3fc';
    const colorRgb = hexToRgb01(colorHex);

    const node = {
      ...raw,
      id,
      name: raw.name || id,
      clade,
      index,
      depth,
      parent,
      children: [],
      descendantCount: 0,
      leafCount: 0,
      height: 0,
      extinct: Boolean(raw.extinct),
      isRoot: depth === 0,
      hasCrossLink: false,
      crossLinks: [],
      colorHex,
      colorRgb,
      z: [0, 0],
      frameCam: IDENTITY_CAM,
      cam: IDENTITY_CAM,
      importance: 0,
      hypDist: 0,
    };

    nodes.push(node);
    nodeById.set(id, node);
    if (depth > maxDepth) maxDepth = depth;

    const rawChildren = Array.isArray(raw.children) ? raw.children : [];
    if (rawChildren.length === 0) {
      node.leafCount = 1;
      return node;
    }

    let leaves = 0;
    let descendants = 0;
    let maxChildHeight = 0;
    for (const rawChild of rawChildren) {
      const child = cloneMeasure(rawChild, node, depth + 1);
      node.children.push(child);
      leaves += child.leafCount;
      descendants += 1 + child.descendantCount;
      if (child.height + 1 > maxChildHeight) maxChildHeight = child.height + 1;
    }
    node.leafCount = leaves;
    node.descendantCount = descendants;
    node.height = maxChildHeight;
    return node;
  }

  const root = cloneMeasure(datasetSpec.root, null, 0);

  // Resolve cross-links gracefully
  const resolvedCrossLinks = [];
  for (const rawLink of datasetSpec.crossLinks || []) {
    const fromId = rawLink.from ?? rawLink.source;
    const toId = rawLink.to ?? rawLink.target;
    const u = fromId != null ? nodeById.get(String(fromId)) : null;
    const v = toId != null ? nodeById.get(String(toId)) : null;
    if (!u || !v || u === v) continue;
    u.hasCrossLink = true;
    v.hasCrossLink = true;
    const linkObj = {
      ...rawLink,
      from: u.id,
      to: v.id,
      u,
      v,
      source: u,
      target: v,
      fromIndex: u.index,
      toIndex: v.index,
    };
    resolvedCrossLinks.push(linkObj);
    u.crossLinks.push(linkObj);
    v.crossLinks.push(linkObj);
  }

  // Assign node importance & base metadata
  const logTotal = Math.log1p(Math.max(1, nodes.length - 1));
  const depthDenom = Math.max(1, maxDepth);
  for (const node of nodes) {
    const depthNorm = node.depth / depthDenom;
    const descScore = Math.log1p(node.descendantCount) / logTotal;
    const depthScore = 1 - depthNorm;
    const tourBonus = tourSet.has(node.id) ? 0.25 : 0;
    const crossBonus = node.hasCrossLink ? 0.15 : 0;
    node.importance = node.isRoot
      ? 1.0
      : Math.min(1.0, 0.45 * descScore + 0.25 * depthScore + tourBonus + crossBonus);
  }

  // Lamping-Rao planar top-down hyperbolic embedding
  const TARGET_MAX_DH = 4.68;

  function embedSubtree(node, centerAngle, halfWedge) {
    const children = node.children;
    if (children.length === 0) return;

    const exp = node.isRoot ? 0.5 : 0.85;
    const childWeights = children.map((c) =>
      node.isRoot
        ? 0.35 + 0.65 * Math.pow(c.leafCount, exp)
        : 0.2 + 0.8 * Math.pow(c.leafCount, exp)
    );
    const totalWeight = childWeights.reduce((acc, w) => acc + w, 0) || 1;
    const totalSpan = 2 * halfWedge;
    let cursor = centerAngle - halfWedge;

    const parentHypD = node.hypDist;
    const remBudget = Math.max(0.12, TARGET_MAX_DH - parentHypD);

    for (let i = 0; i < children.length; i++) {
      const child = children[i];
      const share = childWeights[i] / totalWeight;
      const childSpan = totalSpan * share;
      const childHalfWedge = 0.5 * childSpan;
      const theta = cursor + childHalfWedge;
      cursor += childSpan;

      const stepsLeft = child.height + 1;
      let stepD;
      if (node.isRoot) {
        const rootScale = maxDepth > 10 ? 0.68 : (children.length > 10 ? 1.02 : 0.92);
        stepD = Math.min(rootScale, (remBudget * 1.35) / Math.max(1, stepsLeft));
        stepD = Math.max(0.24, stepD);
      } else {
        const budgetStep = stepsLeft === 1
          ? Math.min(0.86, remBudget * 0.65)
          : Math.min(0.92, (remBudget * 1.22) / stepsLeft);
        const crowdBoost = childHalfWedge < 0.35 ? 1 + 0.16 * (1 - childHalfWedge / 0.35) : 1;
        const stagger = children.length > 8 && child.children.length === 0
          ? (i % 2 === 0 ? 0.9 : 1.1)
          : 1;
        stepD = Math.max(0.08, Math.min(remBudget * 0.9, budgetStep * crowdBoost * stagger));
      }

      const rLocal = Math.tanh(stepD * 0.5);
      const pLocal = [rLocal * Math.cos(theta), rLocal * Math.sin(theta)];
      const frameCam = composeMobius(node.frameCam, mobiusTranslate(pLocal));
      const worldZ = clampDisk(mobiusApply([0, 0], frameCam), TREE_CLAMP_R);

      child.z = worldZ;
      child.frameCam = frameCam;
      child.cam = mobiusInverse(frameCam);
      child.hypDist = hypDistance([0, 0], worldZ);

      if (child.children.length > 0) {
        const nextHalfWedge = children.length === 1 && !node.isRoot
          ? Math.min(0.82 * Math.PI, halfWedge)
          : safeChildHalfWedge(childHalfWedge, stepD);
        embedSubtree(child, theta, nextHalfWedge);
      }
    }
  }

  embedSubtree(root, -Math.PI * 0.5, Math.PI);

  // Build edges list & GPU buffers
  const edges = [];
  for (const node of nodes) {
    if (!node.parent) continue;
    const u = node.parent;
    const v = node;
    const depthNorm = v.depth / depthDenom;
    const hubBoost = v.descendantCount > 8 ? 0.0011 : 0;
    const width = Math.max(0.0026, 0.0068 * Math.pow(0.84, v.depth - 1) + hubBoost);
    const isTourEdge = tourSet.has(u.id) && tourSet.has(v.id);
    edges.push({
      index: edges.length,
      from: u.id,
      to: v.id,
      u,
      v,
      source: u,
      target: v,
      fromIndex: u.index,
      toIndex: v.index,
      isCrossLink: false,
      label: '',
      width,
      depthNorm,
      highlight: isTourEdge ? 0.45 : 0.0,
    });
  }

  for (const link of resolvedCrossLinks) {
    const u = link.u;
    const v = link.v;
    const depthNorm = Math.max(u.depth, v.depth) / depthDenom;
    edges.push({
      index: edges.length,
      from: u.id,
      to: v.id,
      u,
      v,
      source: u,
      target: v,
      fromIndex: u.index,
      toIndex: v.index,
      isCrossLink: true,
      label: link.label || '',
      width: 0.0048,
      depthNorm,
      highlight: 0.65,
    });
  }

  const edgeCount = edges.length;
  const edgeBuffer = new Float32Array(edgeCount * 16);
  for (let i = 0; i < edgeCount; i++) {
    const e = edges[i];
    const base = i * 16;
    const c1 = e.u.colorRgb;
    const c2 = e.v.colorRgb;
    const a1 = e.isCrossLink ? 0.72 : Math.max(0.32, 0.72 - 0.05 * e.u.depth);
    const a2 = e.isCrossLink ? 0.72 : Math.max(0.3, 0.7 - 0.05 * e.v.depth);

    edgeBuffer[base] = e.u.z[0];
    edgeBuffer[base + 1] = e.u.z[1];
    edgeBuffer[base + 2] = e.v.z[0];
    edgeBuffer[base + 3] = e.v.z[1];
    edgeBuffer[base + 4] = c1[0];
    edgeBuffer[base + 5] = c1[1];
    edgeBuffer[base + 6] = c1[2];
    edgeBuffer[base + 7] = a1;
    edgeBuffer[base + 8] = c2[0];
    edgeBuffer[base + 9] = c2[1];
    edgeBuffer[base + 10] = c2[2];
    edgeBuffer[base + 11] = a2;
    edgeBuffer[base + 12] = e.width;
    edgeBuffer[base + 13] = e.depthNorm;
    edgeBuffer[base + 14] = e.isCrossLink ? 1.0 : 0.0;
    edgeBuffer[base + 15] = e.highlight;
  }

  const nodeCount = nodes.length;
  const nodeBuffer = new Float32Array(nodeCount * 10);
  for (let i = 0; i < nodeCount; i++) {
    const n = nodes[i];
    const base = i * 10;
    const flags =
      (n.isRoot ? 1 : 0) |
      (n.extinct ? 2 : 0) |
      (n.hasCrossLink ? 4 : 0);
    const baseSize = n.isRoot
      ? 0.036
      : Math.max(0.013, 0.015 + 0.016 * n.importance);

    nodeBuffer[base] = n.z[0];
    nodeBuffer[base + 1] = n.z[1];
    nodeBuffer[base + 2] = n.colorRgb[0];
    nodeBuffer[base + 3] = n.colorRgb[1];
    nodeBuffer[base + 4] = n.colorRgb[2];
    nodeBuffer[base + 5] = 1.0;
    nodeBuffer[base + 6] = baseSize;
    nodeBuffer[base + 7] = n.depth / depthDenom;
    nodeBuffer[base + 8] = flags;
    nodeBuffer[base + 9] = n.importance;
  }

  return {
    id: datasetSpec.id,
    title: datasetSpec.title,
    subtitle: datasetSpec.subtitle || '',
    kind: 'tree',
    defaultTiling: datasetSpec.defaultTiling,
    tour,
    palette,
    nodes,
    edges,
    crossLinks: resolvedCrossLinks,
    nodeById,
    root,
    gpuData: {
      edgeCount,
      edgeBuffer,
      nodeCount,
      nodeBuffer,
    },
  };
}

/**
 * Exact hyperbolic reflection across geodesic passing through (v1, v2).
 */
function reflectAcrossGeodesic(z, v1, v2) {
  const v1Conj = cConj(v1);
  const u = cDiv(cSub(v2, v1), cSub([1, 0], cMul(v1Conj, v2)));
  const uLen = cAbs(u);
  if (uLen < 1e-12) return [z[0], z[1]];
  const ux = u[0] / uLen;
  const uy = u[1] / uLen;
  const u2 = [ux * ux - uy * uy, 2 * ux * uy];

  const w = cDiv(cSub(z, v1), cSub([1, 0], cMul(v1Conj, z)));
  const wRef = cMul(u2, cConj(w));
  return cDiv(cAdd(wRef, v1), cAdd([1, 0], cMul(v1Conj, wRef)));
}

function createSpatialIndex() {
  const buckets = new Map();

  function find(p) {
    const ix = Math.round(p[0] * SPATIAL_GRID_SCALE);
    const iy = Math.round(p[1] * SPATIAL_GRID_SCALE);
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const list = buckets.get(`${ix + dx},${iy + dy}`);
        if (!list) continue;
        for (const item of list) {
          if (Math.hypot(item.z[0] - p[0], item.z[1] - p[1]) < SPATIAL_DEDUP_EPS) {
            return item;
          }
        }
      }
    }
    return null;
  }

  function insert(p, value) {
    const ix = Math.round(p[0] * SPATIAL_GRID_SCALE);
    const iy = Math.round(p[1] * SPATIAL_GRID_SCALE);
    const key = `${ix},${iy}`;
    let list = buckets.get(key);
    if (!list) {
      list = [];
      buckets.set(key, list);
    }
    list.push({ z: p, value });
  }

  return { find, insert };
}

/**
 * Build a discrete {p, q} Coxeter tessellation Cayley/vertex-edge universe.
 * @param {object} preset
 * @param {number} [maxShells=4]
 */
function buildEscherUniverse(preset, maxShells = 4) {
  const p = preset.p;
  const q = preset.q;
  const defaultMotif = preset.defaultMotif ?? 1;
  const coxeter = coxeterParams(p, q);
  const [tileARgb, tileBRgb, edgeRgb] = parsePaletteColors(preset.palette);

  const coshHV =
    (Math.cos(Math.PI / p) / Math.sin(Math.PI / p)) *
    (Math.cos(Math.PI / q) / Math.sin(Math.PI / q));
  const rV = Math.sqrt(Math.max(0, (coshHV - 1) / (coshHV + 1)));

  const vertexSpatial = createSpatialIndex();
  const centerSpatial = createSpatialIndex();
  const vertices = [];
  const edgeKeys = new Set();
  const rawEdges = [];

  function getOrCreateVertex(z, shell) {
    const existing = vertexSpatial.find(z);
    if (existing) return existing.value;

    const index = vertices.length;
    const hypDist = hypDistance([0, 0], z);
    const vertex = {
      id: `v${index}`,
      index,
      name: index === 0 ? 'Origin Apex' : `Shell ${shell} · #${index}`,
      shell,
      depth: shell,
      z: [z[0], z[1]],
      hypDist,
      degree: 0,
      parent: null,
      children: [],
      isRoot: shell === 0,
      extinct: false,
      hasCrossLink: false,
      clade: `shell-${shell}`,
      colorRgb: [1, 1, 1],
      colorHex: '#ffffff',
      importance: 0,
      cam: mobiusTranslate([-z[0], -z[1]]),
      frameCam: mobiusTranslate(z),
    };
    vertices.push(vertex);
    vertexSpatial.insert(vertex.z, vertex);
    return vertex;
  }

  function addEdge(u, v) {
    if (u.index === v.index) return;
    const a = Math.min(u.index, v.index);
    const b = Math.max(u.index, v.index);
    const key = `${a}:${b}`;
    if (edgeKeys.has(key)) return;
    edgeKeys.add(key);
    rawEdges.push([u, v]);
  }

  // Central p-gon aligned with Schwarz mirrors (vertices at (2k+1)*pi/p)
  const poly0Verts = [];
  const poly0Nodes = [];
  for (let k = 0; k < p; k++) {
    const theta = ((2 * k + 1) * Math.PI) / p;
    const z = [rV * Math.cos(theta), rV * Math.sin(theta)];
    poly0Verts.push(z);
    poly0Nodes.push(getOrCreateVertex(z, 0));
  }
  for (let k = 0; k < p; k++) {
    addEdge(poly0Nodes[k], poly0Nodes[(k + 1) % p]);
  }

  const originCenter = [0, 0];
  centerSpatial.insert(originCenter, true);
  const queue = [{ verts: poly0Verts, center: originCenter, shell: 0 }];

  for (let head = 0; head < queue.length; head++) {
    const poly = queue[head];
    if (poly.shell >= maxShells || vertices.length >= ESCHER_MAX_VERTICES) continue;
    const nextShell = poly.shell + 1;

    for (let e = 0; e < p; e++) {
      if (vertices.length >= ESCHER_MAX_VERTICES) break;
      const v1 = poly.verts[e];
      const v2 = poly.verts[(e + 1) % p];
      const newCenter = reflectAcrossGeodesic(poly.center, v1, v2);
      if (cAbs(newCenter) >= ESCHER_MAX_RADIUS || centerSpatial.find(newCenter)) {
        continue;
      }

      const newVerts = new Array(p);
      let outOfBounds = false;
      for (let k = 0; k < p; k++) {
        const rv = reflectAcrossGeodesic(poly.verts[k], v1, v2);
        if (cAbs(rv) >= ESCHER_MAX_RADIUS) {
          outOfBounds = true;
          break;
        }
        newVerts[k] = rv;
      }
      if (outOfBounds) continue;

      centerSpatial.insert(newCenter, true);
      const polyNodes = new Array(p);
      for (let k = 0; k < p; k++) {
        polyNodes[k] = getOrCreateVertex(newVerts[k], nextShell);
      }
      for (let k = 0; k < p; k++) {
        addEdge(polyNodes[k], polyNodes[(k + 1) % p]);
      }

      if (nextShell < maxShells) {
        queue.push({ verts: newVerts, center: newCenter, shell: nextShell });
      }
    }
  }

  // Build adjacency & compute vertex degree + BFS parent path back to shell-0
  const adj = Array.from({ length: vertices.length }, () => []);
  for (const [u, v] of rawEdges) {
    adj[u.index].push(v);
    adj[v.index].push(u);
    u.degree += 1;
    v.degree += 1;
  }

  const visited = new Uint8Array(vertices.length);
  const bfsQueue = [];
  for (const v of vertices) {
    if (v.shell === 0) {
      visited[v.index] = 1;
      v.parent = null;
      bfsQueue.push(v);
    }
  }
  for (let head = 0; head < bfsQueue.length; head++) {
    const u = bfsQueue[head];
    for (const nbr of adj[u.index]) {
      if (!visited[nbr.index]) {
        visited[nbr.index] = 1;
        nbr.parent = u;
        u.children.push(nbr);
        bfsQueue.push(nbr);
      }
    }
  }

  const maxObservedShell = Math.max(1, vertices.reduce((m, v) => Math.max(m, v.shell), 0));
  const nodeById = new Map();
  const brightEdge = mixRgb(edgeRgb, [1, 1, 1], 0.35);
  const warmAccent = mixRgb(tileARgb, edgeRgb, 0.65);

  for (const v of vertices) {
    const t = v.shell / maxObservedShell;
    const c = t < 0.5
      ? mixRgb(brightEdge, edgeRgb, t * 2)
      : mixRgb(edgeRgb, mixRgb(warmAccent, tileBRgb, 0.35), (t - 0.5) * 2);
    v.colorRgb = c;
    v.colorHex = rgbToHex(c);
    v.importance = Math.max(0.15, 1.0 - 0.72 * t);
    nodeById.set(v.id, v);
  }

  const edges = rawEdges.map(([u, v], idx) => {
    const shellNorm = Math.max(u.shell, v.shell) / maxObservedShell;
    return {
      index: idx,
      from: u.id,
      to: v.id,
      u,
      v,
      source: u,
      target: v,
      fromIndex: u.index,
      toIndex: v.index,
      isCrossLink: false,
      label: '',
      width: Math.max(0.0042, 0.0095 - 0.0045 * shellNorm),
      depthNorm: shellNorm,
      highlight: u.shell === 0 && v.shell === 0 ? 0.5 : 0.0,
    };
  });

  const edgeCount = edges.length;
  const edgeBuffer = new Float32Array(edgeCount * 16);
  for (let i = 0; i < edgeCount; i++) {
    const e = edges[i];
    const base = i * 16;
    const c1 = e.u.colorRgb;
    const c2 = e.v.colorRgb;
    const a1 = Math.max(0.45, 0.92 - 0.1 * e.u.shell);
    const a2 = Math.max(0.45, 0.92 - 0.1 * e.v.shell);

    edgeBuffer[base] = e.u.z[0];
    edgeBuffer[base + 1] = e.u.z[1];
    edgeBuffer[base + 2] = e.v.z[0];
    edgeBuffer[base + 3] = e.v.z[1];
    edgeBuffer[base + 4] = c1[0];
    edgeBuffer[base + 5] = c1[1];
    edgeBuffer[base + 6] = c1[2];
    edgeBuffer[base + 7] = a1;
    edgeBuffer[base + 8] = c2[0];
    edgeBuffer[base + 9] = c2[1];
    edgeBuffer[base + 10] = c2[2];
    edgeBuffer[base + 11] = a2;
    edgeBuffer[base + 12] = e.width;
    edgeBuffer[base + 13] = e.depthNorm;
    edgeBuffer[base + 14] = 0.0;
    edgeBuffer[base + 15] = e.highlight;
  }

  const nodeCount = vertices.length;
  const nodeBuffer = new Float32Array(nodeCount * 10);
  for (let i = 0; i < nodeCount; i++) {
    const v = vertices[i];
    const base = i * 10;
    const flags = v.shell === 0 ? 1 : 0;
    const baseSize = v.shell === 0
      ? 0.028
      : Math.max(0.013, 0.025 - 0.0025 * v.shell);

    nodeBuffer[base] = v.z[0];
    nodeBuffer[base + 1] = v.z[1];
    nodeBuffer[base + 2] = v.colorRgb[0];
    nodeBuffer[base + 3] = v.colorRgb[1];
    nodeBuffer[base + 4] = v.colorRgb[2];
    nodeBuffer[base + 5] = 1.0;
    nodeBuffer[base + 6] = baseSize;
    nodeBuffer[base + 7] = v.shell / maxObservedShell;
    nodeBuffer[base + 8] = flags;
    nodeBuffer[base + 9] = v.importance;
  }

  return {
    id: preset.id || `escher-${p}-${q}`,
    title: preset.title || preset.name || `{${p}, ${q}} Tessellation`,
    subtitle: preset.subtitle || '',
    kind: 'escher',
    preset,
    coxeter,
    defaultTiling: {
      p,
      q,
      motif: defaultMotif,
      palette: preset.palette,
    },
    tour: preset.tour || [],
    palette: preset.palette,
    nodes: vertices,
    edges,
    crossLinks: [],
    nodeById,
    root: vertices[0] || null,
    gpuData: {
      edgeCount,
      edgeBuffer,
      nodeCount,
      nodeBuffer,
    },
  };
}

  HC.layout = {
    buildTreeUniverse,
    buildEscherUniverse,
  };
})();
