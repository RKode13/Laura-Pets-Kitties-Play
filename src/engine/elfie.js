// Elfie the elf: today's spot (by the REAL calendar date in December), his
// little sprite with poses and props, and the flashback cards.
window.LPK = window.LPK || {};

LPK.elfie = (() => {
  const RED = "#d42f36", RED2 = "#a82028", WHITE = "#f6f4ee", SKIN = "#f2c8a6", CHEEK = "#ec8a8a", EYE = "#2a2228";

  // Which December day is it? (null outside December.) LPK.game.elfDay can override for testing.
  function today() {
    const G = LPK.game;
    if (G && G.elfDay) return G.elfDay;
    const d = new Date();
    return d.getMonth() === 11 ? d.getDate() : null;
  }
  function dateKey(day) { return `${new Date().getFullYear()}-12-${String(day).padStart(2, "0")}`; }
  function spot(day = today()) { return day ? LPK.elfieSpots[day] : null; }

  // Elfie, drawn with his "seat" at (x, y). ~12px tall sitting.
  function draw(g, x, y, pose, prop, t) {
    const R = (a, b, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x + a), Math.round(y + b), w, h); };
    const head = (hx, hy, tilt) => {
      R(hx - 2, hy - 4, 5, 4, SKIN);                                  // face
      R(hx - 1, hy - 3, 1, 1, EYE); R(hx + 1, hy - 3, 1, 1, EYE);     // big innocent eyes
      R(hx - 2, hy - 2, 1, 1, CHEEK); R(hx + 2, hy - 2, 1, 1, CHEEK);
      R(hx - 3, hy - 5, 7, 1, WHITE);                                 // fuzzy hat brim
      R(hx - 2, hy - 7, 5, 2, RED); R(hx - 1 + tilt, hy - 9, 3, 2, RED); R(hx + 1 + tilt * 2, hy - 10, 2, 1, RED);   // pointy hat
      R(hx + 2 + tilt * 3, hy - 11, 2, 2, WHITE);                     // pom-pom
      R(hx - 2, hy, 5, 1, WHITE);                                     // the white collar points
      R(hx - 1, hy + 1, 1, 1, WHITE); R(hx + 1, hy + 1, 1, 1, WHITE);
    };
    if (pose === "peek") {                                            // just his head poking up
      head(0, 0, 1);
      R(-3, 0, 2, 1, WHITE); R(2, 0, 2, 1, WHITE);                    // little mittens on the edge
      if (prop === "shoe") { R(-6, 1, 12, 4, "#4a3a32"); R(-6, 4, 13, 1, "#2a2220"); R(-5, 1, 3, 1, "#6a5a52"); }
      return;
    }
    if (pose === "lie") {                                             // lying on his back, head on the left
      R(-2, -3, 8, 3, RED); R(6, -3, 3, 2, RED2); R(9, -3, 2, 1, WHITE);   // body, legs, little shoe
      R(-1, -4, 1, 1, WHITE);
      R(-6, -4, 4, 4, SKIN); R(-5, -3, 1, 1, EYE); R(-3, -3, 1, 1, EYE);
      R(-9, -4, 3, 3, RED); R(-10, -3, 1, 1, WHITE); R(-6, -5, 4, 1, WHITE);
      if (prop === "bubbles") for (let i = 0; i < 6; i++) { const b = Math.sin(t * 2 + i) * 1.5; R(-8 + i * 3, -6 - (i % 3) + b, 2, 2, "rgba(255,255,255,0.85)"); }
      return;
    }
    if (pose === "hang") {                                            // hanging by his mittens, legs dangling
      const sw = Math.round(Math.sin(t * 2) * 1);
      R(-3, 0, 1, 1, WHITE); R(3, 0, 1, 1, WHITE);                    // mittens holding on
      R(-3, 1, 1, 3, RED); R(3, 1, 1, 3, RED);                        // arms up
      head(0, 6, 0);
      R(-2, 7, 5, 4, RED); R(-1 + sw, 11, 1, 3, RED2); R(1 + sw, 11, 1, 3, RED2); R(-1 + sw, 14, 1, 1, WHITE); R(1 + sw, 14, 1, 1, WHITE);
      return;
    }
    // sitting (also "star" and "toast"): head, body, legs dangling over the edge
    const bob = pose === "star" ? Math.round(Math.sin(t * 3) * 0.6) : 0;
    head(0, -5 + bob, 1);
    R(-2, -4 + bob, 5, 4, RED);                                       // body
    R(-3, -3 + bob, 1, 2, RED); R(3, -3 + bob, 1, 2, RED);            // arms
    R(-3, -1 + bob, 1, 1, WHITE); R(3, -1 + bob, 1, 1, WHITE);        // mittens
    R(-2, 0, 2, 1, RED2); R(1, 0, 2, 1, RED2); R(-2, 1, 1, 3, RED2); R(2, 1, 1, 3, RED2);   // legs over the edge
    R(-2, 4, 1, 1, WHITE); R(2, 4, 1, 1, WHITE);
    if (pose === "star") {                                            // twinkling star sparkle
      const k = (Math.sin(t * 4) + 1) / 2;
      g.globalAlpha = 0.4 + k * 0.6; R(4, -14, 1, 3, "#ffe880"); R(3, -13, 3, 1, "#ffe880"); R(-6, -10, 1, 1, "#fff6c0"); R(6, -7, 1, 1, "#fff6c0"); g.globalAlpha = 1;
    }
    if (prop === "bubbly" || pose === "toast") {                      // a champagne flute of sparkling white grape juice
      R(4, -9, 2, 3, "rgba(235,225,150,0.95)"); R(4, -9, 2, 1, "#fff8d8"); R(4, -6, 2, 1, "#e8eef4"); R(5, -5, 1, 2, "#e8eef4"); R(4, -3, 3, 1, "#e8eef4");
      const k = Math.floor(t * 6) % 3; R(4 + (k % 2), -11 - k, 1, 1, "#fffbe0");   // bubbles fizzing up
    }
    if (prop === "laptop") { R(-7, -2, 5, 3, "#3a3a44"); R(-6, -1, 3, 1, "#8ad8ff"); }
    if (prop === "trophy") { R(5, -5, 3, 3, "#e8c040"); R(6, -2, 1, 2, "#c8a030"); R(5, 0, 3, 1, "#c8a030"); }
    if (prop === "hammer") { R(4, -4, 1, 4, "#8a6a4a"); R(3, -5, 3, 2, "#7a7a84"); }
    if (prop === "stitch") { R(-5, -3, 2, 3, "#e84a5a"); R(3, -3, 2, 3, "#3ac0e8"); R(-3, -3, 6, 3, "#1a1a20"); R(-2, -2, 4, 1, "#7ad08a"); }
    if (prop === "cookies") { R(5, -1, 4, 1, "#f4f2ee"); R(5, -3, 2, 2, "#c88a4a"); R(7, -2, 2, 1, "#c88a4a"); R(-6, -2, 2, 2, "#c88a4a"); }
    if (prop === "milk") { R(5, -5, 3, 5, "#f8f8f4"); R(5, -5, 3, 1, "#d8d8d8"); R(-7, -1, 4, 1, "#f4f2ee"); R(-6, -2, 2, 1, "#c88a4a"); }
    if (prop === "paper") { R(-3, -6 + bob, 7, 4, "#f4f0e0"); R(-2, -5 + bob, 5, 1, "#d84a4a"); R(-2, -3 + bob, 4, 1, "#9a9aa8"); }
    if (prop === "toothbrush") { R(3, -7, 1, 4, "#4ac0e8"); R(3, -8, 1, 1, "#ffffff"); R(-1, -2, 2, 1, "#ffffff"); }
  }

  // A flashback card: a real snapshot of the room around his spot (cached), with Elfie in it
  const SW = 120, SH = 80, snaps = {};
  function snapshot(day) {
    if (snaps[day]) return snaps[day];
    const s = spot(day), G = LPK.game, w = G && G.worlds && G.worlds[s.room], R = LPK.roomRenderer;
    const c = document.createElement("canvas"); c.width = SW; c.height = SH;
    const g = c.getContext("2d"); g.imageSmoothingEnabled = false;
    g.fillStyle = "#2a2230"; g.fillRect(0, 0, SW, SH);
    if (w && R) {
      const ox = Math.round(Math.max(0, Math.min(w.width - SW, s.x - SW / 2))), oy = Math.round(Math.max(0, Math.min(w.height - SH, s.y - SH * 0.55)));
      g.save(); g.translate(-ox, -oy);
      try {
        R.drawFloor(g, w); R.drawWalls(g, w, 0);
        w.def.furniture.map(f => R.furnitureDraw(f, w, 0)).sort((a, b) => a.sortY - b.sortY).forEach(it => it.draw(g));
      } catch (err) { /* a room that can't be drawn off-screen just keeps the plain backdrop */ }
      g.restore();
      c.ox = ox; c.oy = oy;
    } else { c.ox = s.x - SW / 2; c.oy = s.y - SH / 2; }
    return (snaps[day] = c);
  }
  function clearSnaps() { for (const k in snaps) delete snaps[k]; }
  const cardC = document.createElement("canvas"), cg = cardC.getContext("2d");
  function drawCard(ctx, x, y, w, h, day, found, t) {
    const s = spot(day); if (!s) return;
    const snap = snapshot(day);
    cardC.width = SW; cardC.height = SH; cg.imageSmoothingEnabled = false;
    cg.drawImage(snap, 0, 0);
    draw(cg, s.x - snap.ox, s.y - snap.oy, s.pose, s.prop, t);
    ctx.save();
    ctx.fillStyle = "#fbfaf2"; ctx.fillRect(x - 6, y - 6, w + 12, h + 34);                         // polaroid frame
    ctx.imageSmoothingEnabled = false; ctx.drawImage(cardC, 0, 0, SW, SH, x, y, w, h);
    ctx.restore();
    return s;
  }

  return { today, dateKey, spot, draw, drawCard, clearSnaps };
})();
