// Orbital model shared by the Mars explainers (ported from the standalone pages).
// ---- orbital model (shared by page and tests) ----
const D2R = Math.PI / 180, R2D = 180 / Math.PI;
// JPL approximate Keplerian elements (Standish), valid 1800-2050:
// a, e, I, L, long. perihelion, long. node, then rates per Julian century
const EL = {
  earth: [[1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0],
          [0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0]],
  mars:  [[1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891],
          [0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343]]
};
const jdOf = ms => ms / 864e5 + 2440587.5;
const wrap180 = d => ((d + 180) % 360 + 360) % 360 - 180;
const wrap360 = d => (d % 360 + 360) % 360;
function elems(p, jd) {
  const T = (jd - 2451545) / 36525, [e0, r] = EL[p];
  return e0.map((v, i) => v + r[i] * T);
}
// position in the orbit's own plane (x toward perihelion, Sun at origin) for each kind of orbit
function inPlane(kind, a, e, M) {
  if (kind === 'conc') return [a * Math.cos(M), a * Math.sin(M)];             // Sun-centred circle, steady pace
  if (kind === 'ecc') return [-e * a + a * Math.cos(M), a * Math.sin(M)];      // Sun off-centre, steady pace about the centre
  if (kind === 'equant') {                                                     // Sun off-centre, steady pace seen from the equant
    const cx = -e * a, qx = -2 * e * a, ux = Math.cos(M), uy = Math.sin(M);
    const b = (qx - cx) * ux, c = (qx - cx) ** 2 - a * a, t = -b + Math.sqrt(b * b - c);
    return [qx + t * ux, t * uy];
  }
  let E = M + e * Math.sin(M);                                                 // Kepler ellipse
  for (let k = 0; k < 8; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  return [a * (Math.cos(E) - e), a * Math.sqrt(1 - e * e) * Math.sin(E)];
}
// heliocentric ecliptic xyz (AU); every kind shares the real orbit's size, tilt and orientation
function pos(p, jd, kind) {
  const [a, e, I, L, wb, Om] = elems(p, jd);
  const w = (wb - Om) * D2R, O = Om * D2R, i = I * D2R;
  const [xp, yp] = inPlane(kind, a, e, wrap180(L - wb) * D2R);
  const cw = Math.cos(w), sw = Math.sin(w), cO = Math.cos(O), sO = Math.sin(O), ci = Math.cos(i), si = Math.sin(i);
  return [(cw * cO - sw * sO * ci) * xp + (-sw * cO - cw * sO * ci) * yp,
          (cw * sO + sw * cO * ci) * xp + (-sw * sO + cw * cO * ci) * yp,
          sw * si * xp + cw * si * yp];
}
const kepler = (p, jd) => pos(p, jd, 'kepler');
// uniform circle in the ecliptic at the planet's mean longitude
function circle(p, jd) {
  const el = elems(p, jd), L = el[3] * D2R, a = el[0];
  return [a * Math.cos(L), a * Math.sin(L), 0];
}
const lonlat = v => [wrap360(Math.atan2(v[1], v[0]) * R2D), Math.atan2(v[2], Math.hypot(v[0], v[1])) * R2D];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
// each model returns sky position [lon, lat] and the geometry for its diagram
const MODELS = {
  geo: {
    name: 'Earth-centred circle', short: 'Earth circle',
    sky(jd, off) { return [wrap360(elems('mars', jd)[3] + off), 0]; }
  },
  ptol: {
    name: 'Ptolemy: deferent + epicycle', short: 'Ptolemy',
    sky(jd) { return lonlat(sub(pos('mars', jd, 'conc'), pos('earth', jd, 'conc'))); }
  },
  cop: {
    name: 'Copernicus: circles round the Sun', short: 'Copernicus',
    sky(jd) { return lonlat(sub(pos('mars', jd, 'conc'), pos('earth', jd, 'conc'))); }
  },
  ecc: {
    name: 'Off-centre circles', short: 'Off-centre',
    sky(jd) { return lonlat(sub(pos('mars', jd, 'ecc'), pos('earth', jd, 'ecc'))); }
  },
  equant: {
    name: 'Off-centre circles + equant', short: 'Equant',
    sky(jd) { return lonlat(sub(pos('mars', jd, 'equant'), pos('earth', jd, 'equant'))); }
  },
  real: {
    name: 'Real sky (Kepler ellipses)', short: 'Real sky',
    sky(jd) { return lonlat(sub(kepler('mars', jd), kepler('earth', jd))); }
  }
};
// phase for the Earth-centred circle that best matches the real sky over a span
function fitOffset(jd0, jd1) {
  let s = 0, c = 0;
  for (let jd = jd0; jd <= jd1; jd += 2) {
    const d = (MODELS.real.sky(jd)[0] - elems('mars', jd)[3]) * D2R;
    s += Math.sin(d); c += Math.cos(d);
  }
  return Math.atan2(s, c) * R2D;
}
// angular separation on the sky in degrees
function sep(a, b) {
  const [l1, b1] = a.map(x => x * D2R), [l2, b2] = b.map(x => x * D2R);
  const c = Math.sin(b1) * Math.sin(b2) + Math.cos(b1) * Math.cos(b2) * Math.cos(l1 - l2);
  return Math.acos(Math.min(1, Math.max(-1, c))) * R2D;
}
// times (ms) when the real Mars stands still on the sky, between t0 and t1
function stations(t0, t1) {
  const out = [], H = 36e5, lon = t => MODELS.real.sky(jdOf(t))[0];
  let pr = null;
  for (let t = t0; t <= t1; t += 6 * H) {
    const r = wrap180(lon(t + H) - lon(t - H));
    if (pr !== null && Math.sign(r) !== Math.sign(pr)) {
      let a = t - 6 * H, b = t;   // bisect to the minute
      for (let k = 0; k < 12; k++) { const c = (a + b) / 2, rc = wrap180(lon(c + H) - lon(c - H)); if (Math.sign(rc) === Math.sign(pr)) a = c; else b = c; }
      out.push({ t: (a + b) / 2, back: r < 0 });
    }
    pr = r;
  }
  return out;
}

export { D2R, EL, jdOf, wrap180, wrap360, elems, inPlane, pos, kepler, circle, lonlat, sub, MODELS, fitOffset, sep, stations, R2D };
