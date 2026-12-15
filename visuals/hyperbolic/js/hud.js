(() => {
  'use strict';
  const HC = (globalThis.HyperbolicCosmos = globalThis.HyperbolicCosmos || {});
  const d3 = globalThis.d3;
  const {
    mobiusApply,
    projectPoint,
    sampleGeodesic,
    hypDistance,
    conformalFactor,
  } = HC.math;

const DEFAULT_CAM = Object.freeze({ rx: 1, ry: 0, tx: 0, ty: 0 });
const SPARK_R_MAX = 3.2;
const SPARK_W = 92;
const SPARK_H = 28;

/**
 * Apply radial hyperbolic bloom scale around the disk origin.
 * @param {number[]} z
 * @param {number} bloom
 * @returns {number[]}
 */
function bloomDiskPoint(z, bloom) {
  if (bloom >= 0.999) return z;
  const r = Math.hypot(z[0], z[1]);
  if (r < 1e-6) return z;
  const rClamped = Math.min(r, 0.999999);
  const rScaled = Math.tanh(bloom * Math.atanh(rClamped));
  const s = rScaled / r;
  return [z[0] * s, z[1] * s];
}

/**
 * Interactive SVG/D3 observatory overlay: astrolabe bezel, collision-free focal
 * node labels, Delaunay hit-testing, lineage/cross-link geodesics, 2-point
 * Escher geodesic ruler, reticle lock, and hyperbolic growth sparkline.
 */
class HyperbolicHUD {
  /**
   * @param {SVGSVGElement | string} svgEl
   * @param {SVGSVGElement | string} sparklineSvgEl
   */
  constructor(svgEl, sparklineSvgEl) {
    this.svg = d3.select(svgEl);
    this.sparkSvg = sparklineSvgEl ? d3.select(sparklineSvgEl) : null;

    this.svg.selectAll('*').remove();
    this.bezelGroup = this.svg.append('g').attr('class', 'bezel');
    this.lineageGroup = this.svg.append('g').attr('class', 'lineage');
    this.measureGroup = this.svg.append('g').attr('class', 'measure');
    this.labelsGroup = this.svg.append('g').attr('class', 'labels');
    this.reticleGroup = this.svg.append('g').attr('class', 'reticle');

    this._lineGen = d3
      .line()
      .defined((p) => p !== null)
      .x((p) => p[0])
      .y((p) => p[1]);

    this.universe = null;
    this.viewport = null;
    this._visibleNodes = [];
    this._delaunay = null;

    this._initSparkline();
  }

  /** Build Euclidean vs. Hyperbolic circumference growth curves inside the sparkline SVG. */
  _initSparkline() {
    if (!this.sparkSvg || this.sparkSvg.empty()) return;

    this.sparkSvg.selectAll('*').remove();

    const padL = 4;
    const padR = 5;
    const padT = 4;
    const padB = 4;
    const maxCircumference = 2 * Math.PI * Math.sinh(SPARK_R_MAX);

    this._sparkX = d3.scaleLinear().domain([0, SPARK_R_MAX]).range([padL, SPARK_W - padR]);
    this._sparkY = d3.scaleLinear().domain([0, maxCircumference]).range([SPARK_H - padB, padT]);

    const defs = this.sparkSvg.append('defs');
    const grad = defs
      .append('linearGradient')
      .attr('id', 'spark-hyp-grad')
      .attr('x1', '0%')
      .attr('y1', '100%')
      .attr('x2', '100%')
      .attr('y2', '0%');
    grad.append('stop').attr('offset', '0%').attr('stop-color', '#68e0ff');
    grad.append('stop').attr('offset', '100%').attr('stop-color', '#f4c15d');

    const rSamples = d3.range(0, SPARK_R_MAX + 0.04, 0.08);
    const euclidLine = d3
      .line()
      .x((r) => this._sparkX(r))
      .y((r) => this._sparkY(2 * Math.PI * r));
    const hypLine = d3
      .line()
      .x((r) => this._sparkX(r))
      .y((r) => this._sparkY(2 * Math.PI * Math.sinh(r)));

    this.sparkSvg
      .append('path')
      .datum(rSamples)
      .attr('class', 'spark-euclid')
      .attr('d', euclidLine);

    this.sparkSvg
      .append('path')
      .datum(rSamples)
      .attr('class', 'spark-hyp')
      .attr('stroke', 'url(#spark-hyp-grad)')
      .attr('d', hypLine);

    this._sparkDotHalo = this.sparkSvg
      .append('circle')
      .attr('class', 'spark-dot-halo')
      .attr('r', 4.6)
      .attr('cx', this._sparkX(0))
      .attr('cy', this._sparkY(0));

    this._sparkDot = this.sparkSvg
      .append('circle')
      .attr('class', 'spark-dot')
      .attr('r', 2.4)
      .attr('cx', this._sparkX(0))
      .attr('cy', this._sparkY(0));
  }

  /**
   * Rebuild the outer astrolabe bezel rings, degree ticks, and cardinal markers.
   * @param {{ width: number, height: number, cx: number, cy: number, radius: number }} viewport
   */
  resize(viewport) {
    if (!viewport) return;
    this.viewport = viewport;
    const { width, height, cx, cy, radius } = viewport;

    this.svg.attr('viewBox', `0 0 ${width} ${height}`);
    this.bezelGroup.selectAll('*').remove();

    this.bezelGroup
      .append('circle')
      .attr('class', 'bezel-ring-outer')
      .attr('cx', cx)
      .attr('cy', cy)
      .attr('r', radius + 9);

    this.bezelGroup
      .append('circle')
      .attr('class', 'bezel-ring')
      .attr('cx', cx)
      .attr('cy', cy)
      .attr('r', radius);

    const degrees = d3.range(0, 360, 5);
    this.bezelGroup
      .selectAll('line.bezel-tick')
      .data(degrees)
      .join('line')
      .attr('class', (deg) => {
        if (deg % 90 === 0) return 'bezel-tick bezel-tick--cardinal';
        if (deg % 15 === 0) return 'bezel-tick bezel-tick--major';
        return 'bezel-tick';
      })
      .attr('x1', (deg) => cx + Math.cos((deg * Math.PI) / 180) * (radius + 1))
      .attr('y1', (deg) => cy - Math.sin((deg * Math.PI) / 180) * (radius + 1))
      .attr('x2', (deg) => {
        const len = deg % 90 === 0 ? 10 : deg % 15 === 0 ? 6 : 3;
        return cx + Math.cos((deg * Math.PI) / 180) * (radius + 1 + len);
      })
      .attr('y2', (deg) => {
        const len = deg % 90 === 0 ? 10 : deg % 15 === 0 ? 6 : 3;
        return cy - Math.sin((deg * Math.PI) / 180) * (radius + 1 + len);
      });

    const clearance = Math.min(cx, cy, width - cx, height - cy) - radius;
    const labelOffset = clearance >= 24 ? radius + 19 : radius - 14;
    const cardinals = [0, 90, 180, 270];

    this.bezelGroup
      .selectAll('text.bezel-label')
      .data(cardinals)
      .join('text')
      .attr('class', 'bezel-label')
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'central')
      .attr('x', (deg) => cx + Math.cos((deg * Math.PI) / 180) * labelOffset)
      .attr('y', (deg) => cy - Math.sin((deg * Math.PI) / 180) * labelOffset)
      .text((deg) => `${deg}°`);
  }

  /**
   * Bind active universe data and clear stale overlay elements.
   * @param {{ nodes?: any[], nodeById?: Map<string, any> | Record<string, any>, crossLinks?: any[], kind?: string } | null} universe
   */
  setUniverse(universe) {
    this.universe = universe || null;
    this._visibleNodes = [];
    this._delaunay = null;
    this.lineageGroup.selectAll('*').remove();
    this.measureGroup.selectAll('*').remove();
    this.labelsGroup.selectAll('*').remove();
    this.reticleGroup.selectAll('*').remove();
  }

  /**
   * Find the nearest visible node within maxDistPx of a screen pointer coordinate.
   * @param {number} screenX
   * @param {number} screenY
   * @param {number} [maxDistPx=42]
   */
  findNearest(screenX, screenY, maxDistPx = 42) {
    if (!this._delaunay || this._visibleNodes.length === 0) return null;
    const idx = this._delaunay.find(screenX, screenY);
    if (idx == null || idx < 0 || idx >= this._visibleNodes.length) return null;
    const node = this._visibleNodes[idx];
    const dist = Math.hypot(node._sx - screenX, node._sy - screenY);
    return dist <= maxDistPx ? node : null;
  }

  /**
   * Update all HUD layers for the current camera, projection morph, and interaction state.
   * @param {object} state
   */
  update(state = {}) {
    const {
      cam = DEFAULT_CAM,
      morph = 0,
      bloom = 1,
      hoveredId = null,
      selectedId = null,
      measureNodes = [],
      pointerDiskZ = [0, 0],
      viewport,
    } = state;

    const vp = viewport || this.viewport;
    if (!vp) return;

    const bezelOpacity = Math.max(0.12, 1 - Math.max(0, morph - 1) * 2.2);
    this.bezelGroup.style('opacity', bezelOpacity.toFixed(3));

    const measureIdSet = new Set();
    const resolvedMeasure = [];
    for (let i = 0; i < measureNodes.length; i++) {
      const m = this._resolveNode(measureNodes[i]);
      if (m && Array.isArray(m.z)) {
        resolvedMeasure.push(m);
        if (m.id != null) measureIdSet.add(m.id);
      }
    }

    const nodes = this.universe?.nodes || [];
    const visibleNodes = this._projectNodes(nodes, cam, morph, bloom, vp);
    this._visibleNodes = visibleNodes;
    this._delaunay =
      visibleNodes.length > 0
        ? d3.Delaunay.from(
            visibleNodes,
            (d) => d._sx,
            (d) => d._sy
          )
        : null;

    this._updateLabels(visibleNodes, {
      hoveredId,
      selectedId,
      measureIdSet,
      width: vp.width,
      height: vp.height,
    });

    const activeNode = this._resolveNode(selectedId || hoveredId);
    this._updateLineageAndCrossLinks(activeNode, cam, morph, bloom, vp);
    this._updateMeasure(resolvedMeasure, cam, morph, bloom, vp);

    const reticleTarget = this._resolveNode(hoveredId || selectedId);
    this._updateReticle(reticleTarget, selectedId);
    this._updateSparklineDot(pointerDiskZ);
  }

  /** @param {any} ref */
  _resolveNode(ref) {
    if (!ref) return null;
    if (typeof ref === 'object') return ref;
    const map = this.universe?.nodeById;
    if (!map) return null;
    return typeof map.get === 'function' ? (map.get(ref) ?? null) : (map[ref] ?? null);
  }

  /** Project all universe nodes into screen space and cache hit-test metadata. */
  _projectNodes(nodes, cam, morph, bloom, vp) {
    const visible = [];
    const { cx, cy, radius, width, height } = vp;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n._visible = false;
      if (!n || !Array.isArray(n.z)) continue;

      const zIn = bloom < 0.999 ? bloomDiskPoint(n.z, bloom) : n.z;
      const w = mobiusApply(zIn, cam);
      const pt = projectPoint(w, morph);
      if (!pt || pt.visible === false || !Number.isFinite(pt.x) || !Number.isFinite(pt.y)) {
        continue;
      }

      const sx = cx + pt.x * radius;
      const sy = cy - pt.y * radius;
      if (sx < -48 || sx > width + 48 || sy < -48 || sy > height + 48) {
        continue;
      }

      n._sx = sx;
      n._sy = sy;
      n._w = w;
      n._rDisk = Math.hypot(w[0], w[1]);
      n._conformal = conformalFactor(w);
      n._visible = true;
      visible.push(n);
    }

    return visible;
  }

  /** Sample and project a hyperbolic geodesic into an SVG path string. */
  _buildGeodesicPath(z1, z2, cam, morph, bloom, vp, steps = 24) {
    const p1 = mobiusApply(bloom < 0.999 ? bloomDiskPoint(z1, bloom) : z1, cam);
    const p2 = mobiusApply(bloom < 0.999 ? bloomDiskPoint(z2, bloom) : z2, cam);
    const samples = sampleGeodesic(p1, p2, steps);
    const screenPts = samples.map((w) => {
      const pt = projectPoint(w, morph);
      if (!pt || pt.visible === false || !Number.isFinite(pt.x) || !Number.isFinite(pt.y)) {
        return null;
      }
      return [vp.cx + pt.x * vp.radius, vp.cy - pt.y * vp.radius];
    });
    return { d: this._lineGen(screenPts), screenPts };
  }

  /** Priority-rank and AABB-cull node labels so zero text overlaps occur. */
  _updateLabels(visibleNodes, { hoveredId, selectedId, measureIdSet, width, height }) {
    const isEscher = this.universe?.kind === 'escher';
    const rootId = this.universe?.root?.id;
    const maxLabels = isEscher ? (width < 700 ? 6 : 12) : (width < 700 ? 18 : 38);
    const candidates = [];

    for (let i = 0; i < visibleNodes.length; i++) {
      const n = visibleNodes[i];
      const isSelected = n.id === selectedId;
      const isHovered = n.id === hoveredId;
      const isMeasure = measureIdSet.has(n.id);
      const isFocused = isSelected || isHovered || isMeasure;
      const isRoot = rootId != null ? n.id === rootId : n.depth === 0 || (n.parent == null && n.parentId == null);

      if (!isFocused && !isRoot && n._rDisk > 0.955) continue;
      if (!isFocused && (n._sy < 46 || n._sy > height - 64)) continue;

      const importance = Number.isFinite(n.importance)
        ? n.importance
        : isRoot
          ? 10
          : Math.max(0.6, 4.2 - (n.depth ?? 2) * 0.65);

      const rNorm = Math.min(1, n._rDisk);
      let score = importance * Math.pow(Math.max(0.05, 1 - rNorm), 1.4);
      if (rNorm < 0.62) score *= 1.35;
      if (isRoot) score += 60;
      if (isMeasure) score += 350;
      if (isHovered) score += 550;
      if (isSelected) score += 1000;

      n._score = score;
      n._isSelected = isSelected;
      n._isHovered = isHovered;
      n._isMeasure = isMeasure;
      n._isFocused = isFocused;
      n._isRoot = isRoot;
      candidates.push(n);
    }

    candidates.sort((a, b) => b._score - a._score);

    const chosen = [];
    const placedBoxes = [];

    for (let i = 0; i < candidates.length && chosen.length < maxLabels; i++) {
      const n = candidates[i];
      const rawName = n.name ?? n.label ?? n.title ?? String(n.id);
      const mainText = n.extinct ? `† ${rawName}` : rawName;
      const showGlyph = Boolean(
        n.glyph &&
          n.glyph !== rawName &&
          (n._isFocused || (n.glyph.length <= 7 && !n.glyph.startsWith('*')))
      );
      const glyphText = showGlyph ? n.glyph : '';

      const fontSize = n._isRoot ? 15.5 : n._isSelected ? 12.5 : n._isHovered ? 12 : 11.5;
      const charW = fontSize * 0.58;
      const glyphW = glyphText ? glyphText.length * 5.8 + 6 : 0;
      const boxW = mainText.length * charW + glyphW + 14;
      const boxH = fontSize + 8;

      const placeBelow = n._sy < 72;
      let labelX = n._sx;
      const labelY = placeBelow ? n._sy + 18 : n._sy - 11;

      if (n._isFocused) {
        labelX = Math.max(boxW * 0.5 + 8, Math.min(width - boxW * 0.5 - 8, labelX));
      } else if (labelX - boxW * 0.5 < 6 || labelX + boxW * 0.5 > width - 6) {
        continue;
      }

      const x0 = labelX - boxW * 0.5;
      const x1 = labelX + boxW * 0.5;
      const y0 = labelY - fontSize - 2;
      const y1 = labelY + 4;

      let overlaps = false;
      for (let j = 0; j < placedBoxes.length; j++) {
        const b = placedBoxes[j];
        if (x0 < b.x1 && x1 > b.x0 && y0 < b.y1 && y1 > b.y0) {
          overlaps = true;
          break;
        }
      }
      if (overlaps && !n._isSelected) continue;

      const horizonT = Math.max(0, (n._rDisk - 0.56) / 0.4);
      const maxAmbient = isEscher && !n._isRoot ? 0.56 : 0.96;
      const opacity = n._isFocused
        ? 1
        : Math.max(0.16, Math.min(maxAmbient, (1 - Math.pow(horizonT, 1.55)) * maxAmbient));

      const classes = ['node-label'];
      if (n._isRoot) classes.push('node-label--root');
      if (n.extinct) classes.push('node-label--extinct');
      if (n._isMeasure) classes.push('node-label--measure');
      if (n._isHovered) classes.push('node-label--hovered');
      if (n._isSelected) classes.push('node-label--selected');

      n._labelClass = classes.join(' ');
      n._labelX = labelX;
      n._labelY = labelY;
      n._labelOpacity = opacity.toFixed(3);
      n._mainText = mainText;
      n._glyphText = glyphText;

      chosen.push(n);
      placedBoxes.push({ x0, x1, y0, y1, height: boxH });
    }

    const labelSel = this.labelsGroup
      .selectAll('text.node-label')
      .data(chosen, (d) => d.id)
      .join(
        (enter) => {
          const t = enter.append('text').attr('text-anchor', 'middle');
          t.append('tspan').attr('class', 'node-label-main');
          t.append('tspan').attr('class', 'node-glyph');
          return t;
        },
        (update) => update,
        (exit) => exit.remove()
      );

    labelSel
      .attr('class', (d) => d._labelClass)
      .attr('x', (d) => d._labelX)
      .attr('y', (d) => d._labelY)
      .style('opacity', (d) => d._labelOpacity);

    labelSel.select('tspan.node-label-main').text((d) => d._mainText);
    labelSel
      .select('tspan.node-glyph')
      .text((d) => (d._glyphText ? ` ${d._glyphText}` : ''));
  }

  /** Render ancestral path to root and attached cross-links for the active node. */
  _updateLineageAndCrossLinks(activeNode, cam, morph, bloom, vp) {
    const lineageEdges = [];
    const visited = new Set();
    let cur = activeNode;

    while (cur && !visited.has(cur.id)) {
      visited.add(cur.id);
      const parentNode = this._resolveNode(cur.parent ?? cur.parentId);
      if (!parentNode || !Array.isArray(cur.z) || !Array.isArray(parentNode.z)) break;
      const { d } = this._buildGeodesicPath(cur.z, parentNode.z, cam, morph, bloom, vp, 22);
      if (d) {
        lineageEdges.push({ id: `${cur.id}->${parentNode.id}`, d });
      }
      cur = parentNode;
    }

    this.lineageGroup
      .selectAll('path.lineage-arc')
      .data(lineageEdges, (d) => d.id)
      .join('path')
      .attr('class', 'lineage-arc')
      .attr('d', (d) => d.d);

    const crossEdges = [];
    const links = this.universe?.crossLinks;
    if (activeNode && Array.isArray(links)) {
      for (let i = 0; i < links.length; i++) {
        const link = links[i];
        const sNode = this._resolveNode(link.source ?? link.from ?? link[0]);
        const tNode = this._resolveNode(link.target ?? link.to ?? link[1]);
        if (!sNode || !tNode || !Array.isArray(sNode.z) || !Array.isArray(tNode.z)) continue;
        if (sNode.id !== activeNode.id && tNode.id !== activeNode.id) continue;
        const { d } = this._buildGeodesicPath(sNode.z, tNode.z, cam, morph, bloom, vp, 26);
        if (d) {
          crossEdges.push({ id: `${sNode.id}~${tNode.id}-${i}`, d });
        }
      }
    }

    this.lineageGroup
      .selectAll('path.cross-arc')
      .data(crossEdges, (d) => d.id)
      .join('path')
      .attr('class', 'cross-arc')
      .attr('d', (d) => d.d);
  }

  /** Render Escher 2-point geodesic laser ruler and exact hyperbolic distance badge. */
  _updateMeasure(measureNodes, cam, morph, bloom, vp) {
    const endpoints = [];
    for (let i = 0; i < measureNodes.length; i++) {
      const m = measureNodes[i];
      const zIn = bloom < 0.999 ? bloomDiskPoint(m.z, bloom) : m.z;
      const w = mobiusApply(zIn, cam);
      const pt = projectPoint(w, morph);
      if (pt && pt.visible !== false && Number.isFinite(pt.x) && Number.isFinite(pt.y)) {
        endpoints.push({
          key: m.id ?? `pt-${i}`,
          sx: vp.cx + pt.x * vp.radius,
          sy: vp.cy - pt.y * vp.radius,
        });
      }
    }

    this.measureGroup
      .selectAll('circle.measure-endpoint')
      .data(endpoints, (d) => d.key)
      .join('circle')
      .attr('class', 'measure-endpoint')
      .attr('cx', (d) => d.sx)
      .attr('cy', (d) => d.sy)
      .attr('r', 7.5);

    const arcData = [];
    const pillData = [];

    if (measureNodes.length >= 2) {
      const [n1, n2] = measureNodes;
      const { d, screenPts } = this._buildGeodesicPath(n1.z, n2.z, cam, morph, bloom, vp, 36);
      if (d) {
        arcData.push({ id: 'measure-arc', d });
        const mid =
          screenPts[Math.floor(screenPts.length / 2)] || screenPts.find((p) => p !== null);
        if (mid) {
          const text = `d_ℍ = ${hypDistance(n1.z, n2.z).toFixed(3)}`;
          pillData.push({
            id: 'measure-pill',
            x: mid[0],
            y: Math.max(26, mid[1] - 18),
            w: text.length * 6.8 + 18,
            text,
          });
        }
      }
    }

    this.measureGroup
      .selectAll('path.measure-arc')
      .data(arcData, (d) => d.id)
      .join('path')
      .attr('class', 'measure-arc')
      .attr('d', (d) => d.d);

    const pillSel = this.measureGroup
      .selectAll('g.measure-pill')
      .data(pillData, (d) => d.id)
      .join(
        (enter) => {
          const g = enter.append('g').attr('class', 'measure-pill');
          g.append('rect').attr('class', 'measure-pill-bg').attr('height', 22).attr('rx', 11);
          g.append('text')
            .attr('class', 'measure-pill-text')
            .attr('text-anchor', 'middle')
            .attr('dominant-baseline', 'central');
          return g;
        },
        (update) => update,
        (exit) => exit.remove()
      );

    pillSel.attr('transform', (d) => `translate(${d.x}, ${d.y})`);
    pillSel
      .select('rect.measure-pill-bg')
      .attr('x', (d) => -d.w * 0.5)
      .attr('y', -11)
      .attr('width', (d) => d.w);
    pillSel.select('text.measure-pill-text').text((d) => d.text);
  }

  /** Lock concentric SVG reticle onto the currently hovered or selected node. */
  _updateReticle(targetNode, selectedId) {
    const data = targetNode && targetNode._visible ? [targetNode] : [];
    const reticleSel = this.reticleGroup
      .selectAll('g.reticle-group')
      .data(data, (d) => d.id)
      .join(
        (enter) => {
          const g = enter.append('g').attr('class', 'reticle-group');
          g.append('circle').attr('class', 'reticle-ring');
          g.append('circle').attr('class', 'reticle-ring-inner');
          for (let i = 0; i < 4; i++) {
            g.append('line').attr('class', 'reticle-crosshair');
          }
          return g;
        },
        (update) => update,
        (exit) => exit.remove()
      );

    reticleSel.each(function (d) {
      const g = d3.select(this);
      const isSelected = d.id === selectedId;
      const scaleHint = Math.max(0.78, Math.min(1.22, 2.2 / Math.max(1.6, d._conformal || 2)));
      const rOuter = (isSelected ? 15 : 12) * scaleHint;
      const rInner = rOuter * 0.56;

      g.attr('transform', `translate(${d._sx}, ${d._sy})`);
      g.select('circle.reticle-ring').attr('r', rOuter);
      g.select('circle.reticle-ring-inner').attr('r', rInner);

      const ticks = [
        [rOuter + 2, 0, rOuter + 6, 0],
        [-rOuter - 2, 0, -rOuter - 6, 0],
        [0, rOuter + 2, 0, rOuter + 6],
        [0, -rOuter - 2, 0, -rOuter - 6],
      ];
      g.selectAll('line.reticle-crosshair')
        .data(ticks)
        .attr('x1', (t) => t[0])
        .attr('y1', (t) => t[1])
        .attr('x2', (t) => t[2])
        .attr('y2', (t) => t[3]);
    });
  }

  /** Update the live moving indicator along the hyperbolic growth sparkline. */
  _updateSparklineDot(pointerDiskZ) {
    if (!this._sparkDot || !this._sparkX || !this._sparkY) return;
    const z = Array.isArray(pointerDiskZ) && pointerDiskZ.length >= 2 ? pointerDiskZ : [0, 0];
    const rHyp = Math.min(SPARK_R_MAX, Math.max(0, hypDistance([0, 0], z)));
    const cx = this._sparkX(rHyp);
    const cy = this._sparkY(2 * Math.PI * Math.sinh(rHyp));

    this._sparkDotHalo.attr('cx', cx).attr('cy', cy);
    this._sparkDot.attr('cx', cx).attr('cy', cy);
  }
}

  HC.HyperbolicHUD = HyperbolicHUD;
})();
