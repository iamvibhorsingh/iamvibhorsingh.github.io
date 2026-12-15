// The live line of high water (and of low water) for M2, found every frame by marching squares on
// the M2 phase field. This is the "clock hand" that sweeps around each amphidromic point.
export class Crest {
  constructor(D, filled) {
    this.D = D; this.fre = filled.re; this.fim = filled.im;
    const n = D.nx * D.ny;
    this.u = new Float32Array(n);
    this.states = new Map();
    this.segHi = new Float32Array(1 << 17); this.segLo = new Float32Array(1 << 17);
    this.nHi = 0; this.nLo = 0;
  }
  setFilled(filled) { this.fre = filled.re; this.fim = filled.im; }
  // theta: M2 equilibrium argument (radians)
  update(view, nodes, theta) {
    const { D, fre, fim, u } = this, { nx, ny, kind } = D;
    let ns = this.states.get(view);
    if (!ns) { const n0 = nx * ny; ns = { sx: new Float32Array(n0), sy: new Float32Array(n0), vis: new Uint8Array(n0), version: -1, maxJump: 0 }; this.states.set(view, ns); }
    if (ns.version !== view.version) view.projectNodes(nodes, ns);
    const { sx, sy, vis, maxJump, kx, bx, ky, by } = ns, VW = ns.W, VH = ns.H;
    const ct = Math.cos(theta), st = Math.sin(theta), n = nx * ny;
    for (let p = 0; p < n; p++) u[p] = fim[p] * ct - fre[p] * st;
    let hi = 0, lo = 0;
    const H = this.segHi, Lw = this.segLo;
    const ex = [0, 0, 0, 0], ey = [0, 0, 0, 0];
    for (let j = 0; j < ny - 1; j++) {
      const row = j * nx;
      for (let i = 0; i < nx; i++) {
        const a = row + i, b = row + (i + 1 === nx ? 0 : i + 1), d = a + nx, c = b + nx;
        if (kind[a] | kind[b] | kind[c] | kind[d]) continue;
        const ua = u[a], ub = u[b], uc = u[c], ud = u[d];
        const sa = ua > 0, sb = ub > 0, sc = uc > 0, sd = ud > 0;
        if (sa === sb && sb === sc && sc === sd) continue;
        if (!(vis[a] & vis[b] & vis[c] & vis[d])) continue;
        const Ax = bx + kx * sx[a], Ay = by + ky * sy[a], Bx = bx + kx * sx[b], By = by + ky * sy[b];
        const Cx = bx + kx * sx[c], Cy = by + ky * sy[c], Dx = bx + kx * sx[d], Dy = by + ky * sy[d];
        if ((Ax < -40 && Cx < -40) || (Ax > VW + 40 && Cx > VW + 40) || (Ay < -40 && Cy < -40) || (Ay > VH + 40 && Cy > VH + 40)) continue;
        let m = 0;
        // edges: a-b, b-c, d-c, a-d
        if (sa !== sb) { const t = ua / (ua - ub); ex[m] = Ax + (Bx - Ax) * t; ey[m++] = Ay + (By - Ay) * t; }
        if (sb !== sc) { const t = ub / (ub - uc); ex[m] = Bx + (Cx - Bx) * t; ey[m++] = By + (Cy - By) * t; }
        if (sd !== sc) { const t = ud / (ud - uc); ex[m] = Dx + (Cx - Dx) * t; ey[m++] = Dy + (Cy - Dy) * t; }
        if (sa !== sd) { const t = ua / (ua - ud); ex[m] = Ax + (Dx - Ax) * t; ey[m++] = Ay + (Dy - Ay) * t; }
        if (m < 2) continue;
        if (Math.abs(Ax - Cx) > maxJump || Math.abs(Ay - Cy) > maxJump || Math.abs(Bx - Dx) > maxJump || Math.abs(By - Dy) > maxJump || Math.abs(Ax - Bx) > maxJump || Math.abs(Ay - Dy) > maxJump) continue;
        // crest (G = theta) where cos(G - theta) > 0, i.e. the M2 elevation is positive
        const g = (fre[a] + fre[b] + fre[c] + fre[d]) * ct + (fim[a] + fim[b] + fim[c] + fim[d]) * st;
        const arr = g > 0 ? H : Lw;
        let o = g > 0 ? hi : lo;
        if (o + 8 >= arr.length) continue;
        arr[o++] = ex[0]; arr[o++] = ey[0]; arr[o++] = ex[1]; arr[o++] = ey[1];
        if (m === 4) { arr[o++] = ex[2]; arr[o++] = ey[2]; arr[o++] = ex[3]; arr[o++] = ey[3]; }
        if (g > 0) hi = o; else lo = o;
      }
    }
    this.nHi = hi; this.nLo = lo;
  }
  stroke(ctx, scale = 1) {
    const draw = (arr, n, w, style) => {
      if (!n) return;
      ctx.beginPath();
      for (let k = 0; k < n; k += 4) { ctx.moveTo(arr[k], arr[k + 1]); ctx.lineTo(arr[k + 2], arr[k + 3]); }
      ctx.lineWidth = w; ctx.strokeStyle = style; ctx.stroke();
    };
    ctx.lineCap = 'round';
    draw(this.segLo, this.nLo, 0.9 * scale, 'rgba(180,232,255,0.38)');
    draw(this.segHi, this.nHi, 4.2 * scale, 'rgba(255,236,190,0.13)');
    draw(this.segHi, this.nHi, 1.5 * scale, 'rgba(255,248,226,0.96)');
  }
}
