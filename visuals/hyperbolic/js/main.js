(() => {
  'use strict';
  const d3 = globalThis.d3;
  const HC = globalThis.HyperbolicCosmos || {};
  const {
    IDENTITY_CAM,
    cAbs,
    clampDisk,
    composeMobius,
    conformalFactor,
    flightStepCamera,
    hypDistance,
    mobiusApply,
    mobiusDragStep,
    mobiusRotate,
    unprojectPoint,
  } = HC.math || {};
  const { buildEscherUniverse, buildTreeUniverse } = HC.layout || {};
  const HyperbolicRenderer = HC.HyperbolicRenderer;
  const HyperbolicHUD = HC.HyperbolicHUD;
  const {
    TREE_OF_LIFE,
    WORLD_LANGUAGES,
    ESCHER_MOTIFS,
    ESCHER_PRESETS,
  } = HC.data || {};

const MODEL_NAMES = ['Poincaré ℍ²', 'Beltrami–Klein', 'Hyperboloid Dome'];

const stage = document.getElementById('stage');
const glCanvas = document.getElementById('gl-canvas');
const hudSvg = document.getElementById('hud-svg');
const sparkSvg = document.getElementById('metric-sparkline');

const brandSubtitle = document.getElementById('brand-subtitle');
const statTelemetry = document.getElementById('stat-telemetry');
const universeBtns = Array.from(document.querySelectorAll('.universe-btn'));

const btnSearch = document.getElementById('btn-search');
const btnAutopilot = document.getElementById('btn-autopilot');
const btnReset = document.getElementById('btn-reset');
const btnInfo = document.getElementById('btn-info');

const escherBar = document.getElementById('escher-bar');
const escherPresetsEl = document.getElementById('escher-presets');
const escherMotifsEl = document.getElementById('escher-motifs');
const btnMeasure = document.getElementById('btn-measure');

const morphSlider = document.getElementById('morph-slider');
const morphSnaps = Array.from(document.querySelectorAll('.morph-snap'));
const metricDistEl = document.getElementById('metric-dist');
const metricStretchEl = document.getElementById('metric-stretch');

const dossierEl = document.getElementById('dossier');
const dossierCloseBtn = document.getElementById('dossier-close');
const dossierBadgeEl = document.getElementById('dossier-badge');
const dossierTitleEl = document.getElementById('dossier-title');
const dossierSubEl = document.getElementById('dossier-sub');
const dossierCrumbsEl = document.getElementById('dossier-crumbs');
const dossierNoteEl = document.getElementById('dossier-note');
const dossierStatsEl = document.getElementById('dossier-stats');
const dossierChildrenEl = document.getElementById('dossier-children');
const dossierLinksEl = document.getElementById('dossier-links');

const searchModal = document.getElementById('search-modal');
const searchInput = document.getElementById('search-input');
const searchCloseBtn = document.getElementById('search-close');
const searchResultsEl = document.getElementById('search-results');

const infoModal = document.getElementById('info-modal');
const infoCloseBtn = document.getElementById('info-close');
const gestureHint = document.getElementById('gesture-hint');

const state = {
  universeKey: 'tree-of-life',
  escherPresetId: ESCHER_PRESETS[0].id,
  escherMotif: ESCHER_PRESETS[0].defaultMotif,
  measureMode: false,
  measureNodes: [],
  universe: null,
  cam: { ...IDENTITY_CAM },
  morph: 0,
  bloom: 1,
  hoveredNode: null,
  selectedNode: null,
  pointerDiskZ: [0, 0],
  viewport: { width: 1280, height: 720, cx: 640, cy: 360, radius: 300 },
  velocity: [0, 0],
  autopilot: false,
  autopilotIdx: 0,
  autopilotTimer: null,
  hintDismissed: false,
};

const universeCache = new Map();
const transitionSel = d3.select(stage);

let renderer;
let hud;

function computeViewport(width, height) {
  const isMobile = width <= 768;
  const topPad = isMobile ? 104 : 82;
  const bottomPad = isMobile ? (state.universeKey === 'escher' ? 118 : 74) : (state.universeKey === 'escher' ? 118 : 82);
  const availH = Math.max(160, height - topPad - bottomPad);
  const cx = width * 0.5;
  const cy = topPad + availH * 0.5;
  const radius = Math.max(
    96,
    Math.min((width - (isMobile ? 22 : 64)) * 0.48, availH * 0.485)
  );
  return { width, height, cx, cy, radius };
}

function handleResize() {
  const rect = stage.getBoundingClientRect();
  const width = Math.max(1, Math.round(rect.width || window.innerWidth));
  const height = Math.max(1, Math.round(rect.height || window.innerHeight));
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  state.viewport = computeViewport(width, height);
  renderer.resize(width, height, dpr, state.viewport);
  hud.resize(state.viewport);
}

function getOrBuildUniverse(key, presetId = state.escherPresetId) {
  if (key === 'tree-of-life') {
    if (!universeCache.has('tree-of-life')) {
      universeCache.set('tree-of-life', buildTreeUniverse(TREE_OF_LIFE));
    }
    return universeCache.get('tree-of-life');
  }
  if (key === 'languages') {
    if (!universeCache.has('languages')) {
      universeCache.set('languages', buildTreeUniverse(WORLD_LANGUAGES));
    }
    return universeCache.get('languages');
  }
  const cacheKey = `escher:${presetId}`;
  if (!universeCache.has(cacheKey)) {
    const preset = ESCHER_PRESETS.find((p) => p.id === presetId) || ESCHER_PRESETS[0];
    const shells = preset.p <= 4 ? 7 : preset.p <= 6 ? 5 : 4;
    universeCache.set(cacheKey, buildEscherUniverse(preset, shells));
  }
  return universeCache.get(cacheKey);
}

function dismissHint() {
  if (state.hintDismissed) return;
  state.hintDismissed = true;
  gestureHint.classList.add('is-hidden');
}

function interruptMotion(keepAutopilot = false) {
  transitionSel.interrupt('flight');
  state.velocity = [0, 0];
  if (!keepAutopilot && state.autopilot) {
    setAutopilot(false);
  }
}

function updateHeaderTelemetry() {
  const u = state.universe;
  if (!u) return;
  const modelIdx = state.morph < 0.5 ? 0 : state.morph < 1.5 ? 1 : 2;
  brandSubtitle.textContent = MODEL_NAMES[modelIdx];
  statTelemetry.textContent = `${u.nodes.length} nodes · ${u.edges.length} geodesics`;
}

function updateMetricReadout(z) {
  const pt = Array.isArray(z) ? clampDisk(z, 0.999) : [0, 0];
  const d = hypDistance([0, 0], pt);
  const scale = conformalFactor(pt);
  metricDistEl.textContent = `d_ℍ ${d.toFixed(2)}`;
  metricStretchEl.textContent = `scale ${scale.toFixed(2)}×`;
}

function setMorph(val) {
  const clamped = Math.max(0, Math.min(2, Number(val) || 0));
  state.morph = clamped;
  morphSlider.value = clamped.toFixed(3);

  const activeIdx = clamped < 0.5 ? 0 : clamped < 1.5 ? 1 : 2;
  morphSnaps.forEach((btn) => {
    const target = Number(btn.dataset.morph);
    btn.classList.toggle('is-active', target === activeIdx);
  });
  updateHeaderTelemetry();
}

function animateMorphTo(targetMorph) {
  transitionSel.interrupt('morph');
  const startMorph = state.morph;
  if (Math.abs(startMorph - targetMorph) < 0.002) {
    setMorph(targetMorph);
    return;
  }
  const interp = d3.interpolateNumber(startMorph, targetMorph);
  transitionSel
    .transition('morph')
    .duration(620)
    .ease(d3.easeCubicInOut)
    .tween('morph', () => (t) => {
      setMorph(interp(t));
    });
}

function flyToNode(node, duration = 880, keepAutopilot = false) {
  if (!node || !Array.isArray(node.z)) return;
  interruptMotion(keepAutopilot);
  const startCam = { ...state.cam };
  const targetScreenZ = mobiusApply(node.z, startCam);
  transitionSel
    .transition('flight')
    .duration(duration)
    .ease(d3.easeCubicInOut)
    .tween('flight', () => (t) => {
      state.cam = flightStepCamera(startCam, targetScreenZ, t);
    });
}

function flyToOrigin() {
  interruptMotion(false);
  const startCam = { ...state.cam };
  const originScreenZ = mobiusApply([0, 0], startCam);
  const endCam = flightStepCamera(startCam, originScreenZ, 1);
  const residualAngle = Math.atan2(endCam.ry, endCam.rx);

  transitionSel
    .transition('flight')
    .duration(780)
    .ease(d3.easeCubicInOut)
    .tween('flight', () => (t) => {
      const translated = flightStepCamera(startCam, originScreenZ, t);
      state.cam = composeMobius(mobiusRotate(-residualAngle * t), translated);
    });
}

function openDossier(node) {
  if (!node) {
    closeDossier();
    return;
  }
  state.selectedNode = node;
  const u = state.universe;
  const isEscher = u?.kind === 'escher';

  // Badge
  if (isEscher) {
    dossierBadgeEl.textContent = `${u.preset?.name || 'Tessellation'} · Shell ${node.shell ?? 0}`;
  } else {
    const bits = [];
    if (node.rank) bits.push(node.rank);
    if (node.clade && node.clade !== 'origin') bits.push(node.clade);
    if (node.extinct) bits.push('† Extinct');
    dossierBadgeEl.textContent = bits.join(' · ') || 'Specimen';
  }

  // Title & Subtitle
  dossierTitleEl.textContent = node.extinct ? `† ${node.name}` : node.name;
  if (isEscher) {
    dossierSubEl.textContent = `Vertex #${node.index} · Degree ${node.degree ?? u.preset?.q ?? 3}`;
  } else if (u?.id === 'languages') {
    const parts = [];
    if (node.glyph && node.glyph !== node.name) parts.push(node.glyph);
    if (node.status) parts.push(node.status);
    dossierSubEl.textContent = parts.join('  ·  ');
  } else {
    const parts = [];
    if (node.latin && node.latin !== node.name) parts.push(node.latin);
    if (Number.isFinite(node.mya)) parts.push(`${node.mya} Mya`);
    dossierSubEl.textContent = parts.join('  ·  ');
  }

  // Ancestor Lineage Breadcrumbs
  dossierCrumbsEl.innerHTML = '';
  const ancestors = [];
  let cur = node.parent;
  const seen = new Set([node.id]);
  while (cur && !seen.has(cur.id)) {
    seen.add(cur.id);
    ancestors.unshift(cur);
    cur = cur.parent;
  }
  if (ancestors.length > 0) {
    const trail = ancestors.slice(-4);
    trail.forEach((anc, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'crumb-btn';
      btn.textContent = anc.name;
      btn.addEventListener('click', () => {
        openDossier(anc);
        flyToNode(anc);
      });
      dossierCrumbsEl.appendChild(btn);
      if (idx < trail.length - 1) {
        const sep = document.createElement('span');
        sep.textContent = '›';
        dossierCrumbsEl.appendChild(sep);
      }
    });
  }

  // Note
  if (isEscher) {
    dossierNoteEl.textContent =
      u.preset?.fact ||
      'Regular vertex inside the hyperbolic Coxeter tessellation. Drag to bring any neighboring polygon symmetrically to the origin.';
  } else {
    dossierNoteEl.textContent = node.note || '';
  }

  // Telemetry Stats
  dossierStatsEl.innerHTML = '';
  const stats = [
    { label: 'Hyp. Radius d_ℍ', value: `${hypDistance([0, 0], node.z).toFixed(3)}` },
    { label: 'Local Scale λ(z)', value: `${conformalFactor(node.z).toFixed(2)}×` },
  ];
  if (isEscher) {
    stats.push(
      { label: 'Tessellation Shell', value: `${node.shell ?? 0}` },
      { label: 'Angle Defect', value: `${((u.coxeter?.angleDefect || 0) * (180 / Math.PI)).toFixed(1)}°` }
    );
  } else if (u?.id === 'languages') {
    if (node.speakers) stats.push({ label: 'Speakers', value: node.speakers });
    stats.push({ label: 'Sub-Lineages', value: `${node.descendantCount ?? 0}` });
  } else {
    if (Number.isFinite(node.mya)) stats.push({ label: 'Divergence', value: `${node.mya} Mya` });
    stats.push({ label: 'Clade Size', value: `${(node.descendantCount ?? 0) + 1}` });
  }

  for (const s of stats) {
    const cell = document.createElement('div');
    const lbl = document.createElement('span');
    lbl.className = 'stat-label';
    lbl.textContent = s.label;
    const val = document.createElement('span');
    val.className = 'stat-val';
    val.textContent = s.value;
    cell.append(lbl, val);
    dossierStatsEl.appendChild(cell);
  }

  // Child Jump Chips
  dossierChildrenEl.innerHTML = '';
  const children = Array.isArray(node.children) ? node.children : [];
  if (children.length > 0) {
    const label = document.createElement('span');
    label.className = 'dossier-chips-label';
    label.textContent = isEscher ? 'Adjacent Step Nodes' : `Sub-Branches (${children.length})`;
    dossierChildrenEl.appendChild(label);

    children.slice(0, 8).forEach((child) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.textContent = child.extinct ? `† ${child.name}` : child.name;
      btn.addEventListener('click', () => {
        openDossier(child);
        flyToNode(child);
      });
      dossierChildrenEl.appendChild(btn);
    });
  }

  // Cross-links
  dossierLinksEl.innerHTML = '';
  const links = Array.isArray(node.crossLinks) ? node.crossLinks : [];
  if (links.length > 0) {
    const label = document.createElement('span');
    label.className = 'dossier-chips-label';
    label.textContent = u?.id === 'languages' ? 'Language Contact & Script' : 'Horizontal & Convergent Links';
    dossierLinksEl.appendChild(label);

    links.forEach((lnk) => {
      const other = lnk.u === node ? lnk.v : lnk.u;
      if (!other) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.textContent = `${lnk.label || 'Link'} → ${other.name}`;
      btn.addEventListener('click', () => {
        openDossier(other);
        flyToNode(other);
      });
      dossierLinksEl.appendChild(btn);
    });
  }

  dossierEl.hidden = false;
}

function closeDossier() {
  state.selectedNode = null;
  dossierEl.hidden = true;
}

function buildEscherToolbar() {
  escherPresetsEl.innerHTML = '';
  ESCHER_PRESETS.forEach((preset) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn';
    btn.dataset.preset = preset.id;
    btn.textContent = `{${preset.p},${preset.q}}`;
    btn.title = preset.name;
    btn.classList.toggle('is-active', preset.id === state.escherPresetId);
    btn.addEventListener('click', () => {
      if (state.escherPresetId === preset.id) return;
      state.escherPresetId = preset.id;
      state.escherMotif = preset.defaultMotif;
      switchUniverse('escher', true);
    });
    escherPresetsEl.appendChild(btn);
  });

  escherMotifsEl.innerHTML = '';
  ESCHER_MOTIFS.forEach((m) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn';
    btn.dataset.motif = String(m.id);
    btn.textContent = m.label;
    btn.classList.toggle('is-active', m.id === state.escherMotif);
    btn.addEventListener('click', () => {
      state.escherMotif = m.id;
      syncEscherToolbarActive();
      const preset = ESCHER_PRESETS.find((p) => p.id === state.escherPresetId) || ESCHER_PRESETS[0];
      renderer.setTiling({ p: preset.p, q: preset.q, motif: state.escherMotif, palette: preset.palette });
    });
    escherMotifsEl.appendChild(btn);
  });
}

function syncEscherToolbarActive() {
  escherPresetsEl.querySelectorAll('.chip-btn').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.preset === state.escherPresetId);
  });
  escherMotifsEl.querySelectorAll('.chip-btn').forEach((b) => {
    b.classList.toggle('is-active', Number(b.dataset.motif) === state.escherMotif);
  });
  btnMeasure.setAttribute('aria-pressed', String(state.measureMode));
  btnMeasure.classList.toggle('is-active', state.measureMode);
}

function applyLoadedUniverse(key) {
  const nextUniverse = getOrBuildUniverse(key, state.escherPresetId);
  state.universe = nextUniverse;
  state.hoveredNode = null;
  state.selectedNode = null;
  state.measureNodes = [];
  state.cam = { ...IDENTITY_CAM };
  state.velocity = [0, 0];

  if (key !== 'escher') {
    state.measureMode = false;
  }

  const isEscher = key === 'escher';
  escherBar.hidden = !isEscher;
  if (isEscher) {
    const preset = ESCHER_PRESETS.find((p) => p.id === state.escherPresetId) || ESCHER_PRESETS[0];
    renderer.setTiling({
      p: preset.p,
      q: preset.q,
      motif: state.escherMotif,
      palette: preset.palette,
    });
    syncEscherToolbarActive();
  } else {
    const dt = nextUniverse.defaultTiling || { p: 7, q: 3, motif: 0 };
    renderer.setTiling({
      p: dt.p,
      q: dt.q,
      motif: dt.motif,
      palette: undefined,
    });
  }

  renderer.uploadUniverse(nextUniverse);
  hud.setUniverse(nextUniverse);
  handleResize();
  updateHeaderTelemetry();
  updateMetricReadout([0, 0]);
  closeDossier();
}

function switchUniverse(key, force = false) {
  if (!force && state.universeKey === key && state.universe) return;
  interruptMotion(false);
  state.universeKey = key;

  universeBtns.forEach((btn) => {
    const active = btn.dataset.universe === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  if (!state.universe) {
    state.bloom = 0;
    applyLoadedUniverse(key);
    transitionSel
      .transition('bloom')
      .duration(650)
      .ease(d3.easeCubicOut)
      .tween('bloom', () => {
        const interp = d3.interpolateNumber(0, 1);
        return (t) => {
          state.bloom = interp(t);
        };
      });
    return;
  }

  transitionSel.interrupt('bloom');
  const startBloom = state.bloom;
  transitionSel
    .transition('bloom')
    .duration(210)
    .ease(d3.easeCubicIn)
    .tween('bloom', () => {
      const interp = d3.interpolateNumber(startBloom, 0);
      return (t) => {
        state.bloom = interp(t);
      };
    })
    .on('end', () => {
      applyLoadedUniverse(key);
      transitionSel
        .transition('bloom')
        .duration(540)
        .ease(d3.easeCubicOut)
        .tween('bloom', () => {
          const interp = d3.interpolateNumber(0, 1);
          return (t) => {
            state.bloom = interp(t);
          };
        });
    });
}

/* ---------- Search Modal ---------- */
let searchSelectionIdx = 0;
let currentSearchHits = [];

function openSearch() {
  interruptMotion(false);
  infoModal.hidden = true;
  searchModal.hidden = false;
  searchInput.value = '';
  renderSearchResults('');
  requestAnimationFrame(() => searchInput.focus());
}

function closeSearch() {
  searchModal.hidden = true;
}

function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  const nodes = state.universe?.nodes || [];
  let matches;
  if (!q) {
    matches = [...nodes]
      .sort((a, b) => (b.importance || 0) - (a.importance || 0))
      .slice(0, 28);
  } else {
    matches = nodes
      .map((n) => {
        const name = (n.name || '').toLowerCase();
        const latin = (n.latin || '').toLowerCase();
        const glyph = (n.glyph || '').toLowerCase();
        const clade = (n.clade || '').toLowerCase();
        let score = 0;
        if (name === q) score = 100;
        else if (name.startsWith(q)) score = 70;
        else if (name.includes(q)) score = 45;
        else if (latin.includes(q) || glyph.includes(q)) score = 35;
        else if (clade.includes(q)) score = 20;
        return score > 0 ? { node: n, score: score + (n.importance || 0) * 5 } : null;
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 36)
      .map((item) => item.node);
  }

  currentSearchHits = matches;
  searchSelectionIdx = 0;
  searchResultsEl.innerHTML = '';

  if (matches.length === 0) {
    const empty = document.createElement('li');
    empty.style.padding = '12px 10px';
    empty.style.color = 'var(--text-dim)';
    empty.textContent = 'No matching nodes in this universe.';
    searchResultsEl.appendChild(empty);
    return;
  }

  matches.forEach((n, idx) => {
    const li = document.createElement('li');
    li.classList.toggle('is-selected', idx === 0);
    const btn = document.createElement('button');
    btn.type = 'button';

    const left = document.createElement('span');
    left.textContent = `${n.extinct ? '† ' : ''}${n.name}${n.glyph && n.glyph !== n.name ? ` · ${n.glyph}` : ''}`;

    const right = document.createElement('span');
    right.className = 'search-item-meta';
    if (state.universe?.kind === 'escher') {
      right.textContent = `Shell ${n.shell ?? 0}`;
    } else if (n.latin && n.latin !== n.name) {
      right.textContent = n.latin;
    } else if (n.rank) {
      right.textContent = n.rank;
    }

    btn.append(left, right);
    btn.addEventListener('click', () => {
      closeSearch();
      openDossier(n);
      flyToNode(n);
    });
    li.appendChild(btn);
    searchResultsEl.appendChild(li);
  });
}

/* ---------- Autopilot Tour ---------- */
function setAutopilot(enabled) {
  state.autopilot = Boolean(enabled);
  btnAutopilot.setAttribute('aria-pressed', String(state.autopilot));
  btnAutopilot.classList.toggle('is-active', state.autopilot);

  if (state.autopilotTimer) {
    clearInterval(state.autopilotTimer);
    state.autopilotTimer = null;
  }

  if (!state.autopilot) return;

  const stepTour = () => {
    const u = state.universe;
    if (!u || u.nodes.length === 0) return;

    let tourNodes = [];
    if (Array.isArray(u.tour) && u.tour.length > 0) {
      tourNodes = u.tour.map((id) => u.nodeById.get(id)).filter(Boolean);
    }
    if (tourNodes.length === 0) {
      tourNodes = u.nodes.filter((n) => (n.shell ?? 0) <= 2).slice(0, 10);
    }
    if (tourNodes.length === 0) return;

    const target = tourNodes[state.autopilotIdx % tourNodes.length];
    state.autopilotIdx += 1;
    openDossier(target);
    flyToNode(target, 1450, true);
  };

  stepTour();
  state.autopilotTimer = setInterval(stepTour, 5200);
}

/* ---------- Pointer & Wheel Interactions ---------- */
const activePointers = new Map();

function stageCoords(clientX, clientY) {
  const rect = stage.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  const vp = state.viewport;
  return {
    x,
    y,
    qx: (x - vp.cx) / vp.radius,
    qy: (vp.cy - y) / vp.radius,
  };
}

function screenToDiskSafe(qx, qy) {
  const direct = unprojectPoint(qx, qy, state.morph);
  if (direct) return direct;
  const len = Math.hypot(qx, qy) || 1;
  return clampDisk([(qx / len) * 0.94, (qy / len) * 0.94], 0.94);
}

function bindEvents() {
  window.addEventListener('resize', handleResize);

  universeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      switchUniverse(btn.dataset.universe);
    });
  });

  morphSlider.addEventListener('input', () => {
    transitionSel.interrupt('morph');
    setMorph(Number(morphSlider.value));
  });

  morphSnaps.forEach((btn) => {
    btn.addEventListener('click', () => {
      animateMorphTo(Number(btn.dataset.morph));
    });
  });

  btnMeasure.addEventListener('click', () => {
    state.measureMode = !state.measureMode;
    if (!state.measureMode) state.measureNodes = [];
    syncEscherToolbarActive();
  });

  dossierCloseBtn.addEventListener('click', closeDossier);
  btnReset.addEventListener('click', flyToOrigin);
  btnAutopilot.addEventListener('click', () => setAutopilot(!state.autopilot));
  btnSearch.addEventListener('click', openSearch);
  searchCloseBtn.addEventListener('click', closeSearch);
  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) closeSearch();
  });

  btnInfo.addEventListener('click', () => {
    closeSearch();
    infoModal.hidden = false;
  });
  infoCloseBtn.addEventListener('click', () => {
    infoModal.hidden = true;
  });
  infoModal.addEventListener('click', (e) => {
    if (e.target === infoModal) infoModal.hidden = true;
  });

  searchInput.addEventListener('input', () => {
    renderSearchResults(searchInput.value);
  });

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentSearchHits.length > 0) {
        searchSelectionIdx = (searchSelectionIdx + 1) % currentSearchHits.length;
        searchResultsEl.querySelectorAll('li').forEach((li, i) => {
          li.classList.toggle('is-selected', i === searchSelectionIdx);
        });
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentSearchHits.length > 0) {
        searchSelectionIdx =
          (searchSelectionIdx - 1 + currentSearchHits.length) % currentSearchHits.length;
        searchResultsEl.querySelectorAll('li').forEach((li, i) => {
          li.classList.toggle('is-selected', i === searchSelectionIdx);
        });
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = currentSearchHits[searchSelectionIdx];
      if (target) {
        closeSearch();
        openDossier(target);
        flyToNode(target);
      }
    }
  });

  window.addEventListener('keydown', (e) => {
    if (!searchModal.hidden) {
      if (e.key === 'Escape') closeSearch();
      return;
    }
    if (!infoModal.hidden) {
      if (e.key === 'Escape') infoModal.hidden = true;
      return;
    }
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

    if (e.key === '/') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      closeDossier();
      state.measureNodes = [];
    } else if (e.key === 'r' || e.key === 'R') {
      flyToOrigin();
    } else if (e.key === ' ') {
      e.preventDefault();
      setAutopilot(!state.autopilot);
    } else if (e.key === '1') {
      switchUniverse('tree-of-life');
    } else if (e.key === '2') {
      switchUniverse('languages');
    } else if (e.key === '3') {
      switchUniverse('escher');
    }
  });

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.glass, .modal, button, input, a')) return;
    dismissHint();
    interruptMotion(false);
    stage.setPointerCapture(e.pointerId);

    const pos = stageCoords(e.clientX, e.clientY);
    activePointers.set(e.pointerId, {
      x: pos.x,
      y: pos.y,
      qx: pos.qx,
      qy: pos.qy,
      prevX: pos.x,
      prevY: pos.y,
      prevQx: pos.qx,
      prevQy: pos.qy,
      downX: pos.x,
      downY: pos.y,
      downTime: performance.now(),
      moved: false,
      lastTime: performance.now(),
    });
  });

  stage.addEventListener('pointermove', (e) => {
    const pos = stageCoords(e.clientX, e.clientY);
    const zHover = unprojectPoint(pos.qx, pos.qy, state.morph);
    if (zHover) {
      state.pointerDiskZ = zHover;
      updateMetricReadout(zHover);
    }

    if (activePointers.size === 0) {
      const hit = hud.findNearest(pos.x, pos.y, 34);
      state.hoveredNode = hit;
      stage.style.cursor = hit ? 'pointer' : zHover ? 'grab' : 'default';
      return;
    }

    const ptr = activePointers.get(e.pointerId);
    if (!ptr) return;

    const now = performance.now();
    const dt = Math.max(4, now - ptr.lastTime);

    ptr.prevX = ptr.x;
    ptr.prevY = ptr.y;
    ptr.prevQx = ptr.qx;
    ptr.prevQy = ptr.qy;
    ptr.x = pos.x;
    ptr.y = pos.y;
    ptr.qx = pos.qx;
    ptr.qy = pos.qy;
    ptr.lastTime = now;

    if (Math.hypot(ptr.x - ptr.downX, ptr.y - ptr.downY) > 7) {
      ptr.moved = true;
    }

    if (activePointers.size === 1) {
      const pDisk = screenToDiskSafe(ptr.prevQx, ptr.prevQy);
      const qDisk = screenToDiskSafe(ptr.qx, ptr.qy);
      const step = mobiusDragStep(pDisk, qDisk);
      state.cam = composeMobius(step, state.cam);
      stage.style.cursor = 'grabbing';

      const dvx = (qDisk[0] - pDisk[0]) / dt;
      const dvy = (qDisk[1] - pDisk[1]) / dt;
      state.velocity = [
        state.velocity[0] * 0.45 + dvx * 0.55,
        state.velocity[1] * 0.45 + dvy * 0.55,
      ];
    } else if (activePointers.size === 2) {
      const pts = Array.from(activePointers.values());
      const other = pts[0] === ptr ? pts[1] : pts[0];
      const prevAngle = Math.atan2(ptr.prevQy - other.qy, ptr.prevQx - other.qx);
      const currAngle = Math.atan2(ptr.qy - other.qy, ptr.qx - other.qx);
      let dAngle = currAngle - prevAngle;
      if (dAngle > Math.PI) dAngle -= Math.PI * 2;
      if (dAngle < -Math.PI) dAngle += Math.PI * 2;
      state.cam = composeMobius(mobiusRotate(dAngle), state.cam);
      ptr.moved = true;
      other.moved = true;
      state.velocity = [0, 0];
    }
  });

  function finishPointer(e) {
    const ptr = activePointers.get(e.pointerId);
    activePointers.delete(e.pointerId);
    stage.style.cursor = 'grab';
    if (!ptr) return;

    const elapsed = performance.now() - ptr.downTime;
    const dist = Math.hypot(ptr.x - ptr.downX, ptr.y - ptr.downY);

    if (!ptr.moved && dist < 8 && elapsed < 360) {
      state.velocity = [0, 0];
      const hit = hud.findNearest(ptr.x, ptr.y, e.pointerType === 'touch' ? 44 : 34);
      if (hit) {
        if (state.universe?.kind === 'escher' && state.measureMode) {
          if (state.measureNodes.length >= 2) {
            state.measureNodes = [hit];
          } else if (state.measureNodes[0]?.id !== hit.id) {
            state.measureNodes = [...state.measureNodes, hit];
          }
          state.selectedNode = hit;
          return;
        }
        openDossier(hit);
        flyToNode(hit);
      } else if (!state.measureMode && e.pointerType !== 'mouse') {
        closeDossier();
      }
      return;
    }

    if (performance.now() - ptr.lastTime > 90) {
      state.velocity = [0, 0];
    }
  }

  stage.addEventListener('pointerup', finishPointer);
  stage.addEventListener('pointercancel', finishPointer);

  stage.addEventListener(
    'wheel',
    (e) => {
      if (e.target.closest('#dossier, .modal-card')) return;
      e.preventDefault();
      dismissHint();
      interruptMotion(false);

      if (e.shiftKey) {
        transitionSel.interrupt('morph');
        setMorph(state.morph + e.deltaY * 0.0022);
      } else {
        const dTheta = -e.deltaY * 0.0018;
        state.cam = composeMobius(mobiusRotate(dTheta), state.cam);
      }
    },
    { passive: false }
  );
}

/* ---------- Main Animation Loop ---------- */
let lastFrameMs = performance.now();

function frame(nowMs) {
  const dt = Math.min(48, Math.max(1, nowMs - lastFrameMs));
  lastFrameMs = nowMs;

  if (activePointers.size === 0) {
    const speed = Math.hypot(state.velocity[0], state.velocity[1]);
    if (speed > 0.00004) {
      const dx = Math.max(-0.09, Math.min(0.09, state.velocity[0] * dt));
      const dy = Math.max(-0.09, Math.min(0.09, state.velocity[1] * dt));
      state.cam = composeMobius(mobiusDragStep([0, 0], [dx, dy]), state.cam);
      const decay = Math.exp(-dt * 0.0048);
      state.velocity[0] *= decay;
      state.velocity[1] *= decay;
    } else {
      state.velocity[0] = 0;
      state.velocity[1] = 0;
    }
  }

  const timeSec = nowMs * 0.001;
  const selectedIndex = state.selectedNode ? state.selectedNode.index : -1;
  const hoveredIndex = state.hoveredNode ? state.hoveredNode.index : -1;

  renderer.render({
    cam: state.cam,
    morph: state.morph,
    bloom: state.bloom,
    time: timeSec,
    selectedIndex,
    hoveredIndex,
  });

  hud.update({
    cam: state.cam,
    morph: state.morph,
    bloom: state.bloom,
    hoveredId: state.hoveredNode?.id ?? null,
    selectedId: state.selectedNode?.id ?? null,
    measureNodes: state.measureNodes,
    pointerDiskZ: state.pointerDiskZ,
    viewport: state.viewport,
  });

  requestAnimationFrame(frame);
}

function showStartupError(message) {
  if (gestureHint) {
    gestureHint.classList.remove('is-hidden');
    gestureHint.textContent = message;
  }
  if (brandSubtitle) {
    brandSubtitle.textContent = 'Unavailable';
  }
}

function boot() {
  if (!d3 || !HC.math || !HC.layout || !HyperbolicRenderer || !HyperbolicHUD || !HC.data) {
    showStartupError('Required visualization scripts failed to load. Check internet connection for D3 CDN or refresh.');
    return;
  }
  try {
    renderer = new HyperbolicRenderer(glCanvas);
    hud = new HyperbolicHUD(hudSvg, sparkSvg);
    buildEscherToolbar();
    bindEvents();
    switchUniverse('tree-of-life', true);
    requestAnimationFrame(frame);
  } catch (err) {
    console.error(err);
    showStartupError(err?.message || 'WebGL2 initialization failed in this browser.');
  }
}

boot();
})();
