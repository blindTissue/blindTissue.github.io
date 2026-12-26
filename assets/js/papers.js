// Demos for the paper pages. Plain JavaScript, no libraries.
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  let uid = 0;

  function el(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k.startsWith("on")) e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== null && attrs[k] !== undefined) e.setAttribute(k, attrs[k]);
    }
    kids.flat().forEach((c) => e.append(c));
    return e;
  }
  function svg(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function chart(w, h, label) {
    return svg("svg", { class: "pd-chart", viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": label });
  }
  function slider(label, min, max, step, value, show, onchange) {
    const id = "pd-" + ++uid;
    const out = el("output", { for: id }, show(value));
    const input = el("input", {
      id,
      type: "range",
      min,
      max,
      step,
      value,
      oninput: () => {
        out.textContent = show(+input.value);
        onchange(+input.value);
      },
    });
    return el("label", { for: id }, el("span", {}, label), input, out);
  }
  function choice(label, options, value, onchange) {
    const buttons = options.map(([v, text]) =>
      el(
        "button",
        {
          type: "button",
          "aria-pressed": String(v === value),
          onclick: (ev) => {
            buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === ev.currentTarget)));
            onchange(v);
          },
        },
        text
      )
    );
    return el("div", { class: "pd-seg", role: "group", "aria-label": label }, buttons);
  }
  function select(label, options, value, onchange) {
    const id = "pd-" + ++uid;
    const s = el(
      "select",
      { id, onchange: () => onchange(s.value) },
      options.map(([v, t]) => el("option", v === value ? { value: v, selected: "" } : { value: v }, t))
    );
    return el("label", { for: id }, el("span", {}, label), s);
  }
  function random(seed) {
    return function () {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const line = (pts) => "M" + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L");

  const demos = {};

  // ---------------------------------------------------------------- Afterglow
  demos.afterglow = function (root) {
    const before = ["The", "office", "opens", "at", "nine", ".", "The", "access", "code", "is"];
    const answer = ["7f3a", "-", "b91", "-", "e4", "-", "2d08"];
    const after = [".", "Lunch", "is", "served", "at", "noon", "and", "the", "guest", "code", "changes", "every", "week", "."];
    const own = [
      0.05, 0.08, 0.06, 0.03, 0.07, 0.02, 0.05, 0.42, 0.38, 0.2, 0.95, 0.33, 0.22, 0.12, 0.14, 0.09, 0.1, 0.06, 0.05, 0.03, 0.06, 0.04, 0.11, 0.03,
      0.05, 0.24, 0.31, 0.16, 0.06, 0.13, 0.02,
    ];
    const tokens = before.concat(answer, after);
    const s = { on: false, keep: 10, decay: 0.95 };
    const strip = el("div", { class: "pd-tokens" });
    const out = el("p", { class: "pd-out", "aria-live": "polite" });
    function draw() {
      const score = own.slice();
      if (s.on) for (let i = 1; i < score.length; i++) score[i] = Math.max(score[i], s.decay * score[i - 1]);
      const kept = new Set(
        score
          .map((v, i) => [v, i])
          .sort((a, b) => b[0] - a[0] || a[1] - b[1])
          .slice(0, s.keep)
          .map((p) => p[1])
      );
      strip.replaceChildren(
        ...tokens.map((t, i) => {
          const inAnswer = i >= before.length && i < before.length + answer.length;
          return el(
            "span",
            { class: (kept.has(i) ? "" : "gone ") + (inAnswer ? "ans" : ""), title: "importance " + score[i].toFixed(2) },
            t,
            el("i", { style: `width:${Math.round(score[i] * 100)}%` })
          );
        })
      );
      const read = answer.map((t, i) => (kept.has(before.length + i) ? t : "?".repeat(t.length)));
      const lost = answer.filter((t, i) => !kept.has(before.length + i)).length;
      out.replaceChildren(
        "What is left of the code: ",
        el("code", {}, read.join("")),
        el("br", {}),
        lost
          ? el("b", {}, `${lost} of its ${answer.length} pieces were deleted, so the model has to guess them.`)
          : el(
              "b",
              {},
              s.on
                ? "The whole code is still there, using the same amount of memory."
                : "The whole code survives, but only because this many tokens are kept."
            )
      );
    }
    root.append(
      el(
        "div",
        { class: "pd-controls" },
        choice(
          "Method",
          [
            [false, "Usual scoring"],
            [true, "With Afterglow"],
          ],
          false,
          (v) => {
            s.on = v;
            draw();
          }
        ),
        slider(
          "Tokens kept",
          4,
          24,
          1,
          s.keep,
          (v) => `${v} of ${tokens.length}`,
          (v) => {
            s.keep = v;
            draw();
          }
        ),
        slider(
          "Decay",
          0.5,
          0.99,
          0.01,
          s.decay,
          (v) => v.toFixed(2),
          (v) => {
            s.decay = v;
            draw();
          }
        )
      ),
      strip,
      out
    );
    draw();
  };

  // ------------------------------------------- Collapse: Table 6 of the paper
  demos.collapse = function (root) {
    const alphas = [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3, 5];
    // [previous round, current round (nothing subtracted), then one value for each strength]
    const data = {
      "Llama 3.2 1B": {
        2: [25.55, 51.1, 45.65, 41.49, 38.35, 35.9, 33.96, 32.46, 30.48, 29.4, 29.06, 34.46],
        4: [102.96, 172.59, 159.51, 149.17, 139.4, 130.52, 123.31, 116.8, 106.04, 97.85, 91.67, 80.78],
        6: [250.94, 335.81, 317.5, 300.05, 284.66, 270.73, 257.46, 245.15, 225.13, 206.98, 191.92, 151.71],
        8: [431.18, 535.87, 505.6, 479.08, 454.03, 429.51, 408.78, 388.51, 353.93, 322.34, 295.86, 221.76],
      },
      "Gemma 3 1B": {
        2: [27.1, 50.57, 45.65, 41.73, 38.66, 36.27, 34.45, 32.91, 30.83, 29.71, 29.37, 35.11],
        4: [88.65, 134.76, 126.06, 118.1, 110.89, 104.18, 97.96, 92.92, 83.99, 76.96, 70.74, 57.46],
        6: [182.04, 226.31, 216.95, 208.5, 200, 193.39, 186.35, 179.83, 168.18, 157.98, 149.53, 125.82],
        8: [271.79, 316.48, 307.04, 295.8, 285.85, 276.9, 268.12, 259, 243.05, 229.35, 216.26, 176.88],
      },
      "Qwen 2.5 1.5B": {
        2: [25.44, 42.04, 38.56, 35.98, 33.97, 32.46, 31.25, 30.3, 29.01, 28.21, 27.79, 28.47],
        4: [75.3, 118.26, 110.22, 103.33, 97.46, 92.39, 88.02, 84.14, 77.8, 72.9, 69.17, 60.32],
        6: [166.72, 218.99, 208.12, 198.39, 190.05, 182.16, 175.45, 168.97, 157.82, 148.64, 140.9, 120.73],
        8: [274.94, 346.74, 332.98, 320.35, 309.19, 298.49, 288.34, 279.43, 262.3, 247.84, 235.12, 197.3],
      },
      "Llama 3.1 8B": {
        2: [19.47, 45.02, 39.91, 35.75, 32.47, 29.9, 27.88, 26.32, 24.1, 22.94, 22.58, 37.15],
        4: [80.33, 107.54, 102.32, 96.95, 92.33, 87.76, 83.8, 80.38, 74.24, 70.04, 67.75, 117.87],
        6: [139.36, 161.98, 158.24, 154.69, 151.25, 148.32, 145.27, 143.01, 138.78, 135.56, 135.72, 527.22],
        8: [188.2, 215.32, 209.27, 204.5, 198.86, 193.34, 188.43, 183.64, 174.3, 167.69, 161.62, 259.77],
      },
      "OLMo 3 7B": {
        2: [21.82, 32.74, 30.77, 29.11, 27.68, 26.49, 25.48, 24.66, 23.41, 22.62, 22.13, 22.4],
        4: [44.63, 54.64, 52.23, 49.99, 47.87, 45.98, 44.25, 42.68, 39.93, 37.71, 35.79, 31.18],
        6: [66.84, 78.79, 76.33, 73.82, 71.45, 69.19, 66.9, 64.8, 60.82, 57.17, 53.81, 43.8],
        8: [89.41, 90.95, 87.5, 84.29, 80.98, 77.95, 75.11, 72.46, 67.49, 63.16, 59.41, 48.88],
      },
      "Qwen3 8B": {
        2: [20.13, 27.9, 26.98, 26.27, 25.79, 25.41, 25.18, 25.12, 25.43, 26.42, 28.19, 50.26],
        4: [34.77, 43.69, 42.93, 42.34, 41.82, 41.52, 41.27, 41.2, 41.41, 42.3, 44.01, 70.4],
        6: [49.66, 59.49, 58.23, 57.35, 56.56, 55.8, 55.44, 55.08, 54.91, 55.4, 56.81, 73.32],
        8: [66.86, 75.94, 74.88, 73.93, 73.15, 72.65, 72.38, 72.27, 72.55, 73.58, 76.14, 105.75],
      },
    };
    const s = { model: "Llama 3.2 1B", round: "4", i: 0 };
    const holder = el("div", {});
    const out = el("p", { class: "pd-out", "aria-live": "polite" });
    function draw() {
      const row = data[s.model][s.round];
      const prev = row[0];
      const ys = row.slice(1);
      const W = 640;
      const H = 230;
      const top = Math.max(...ys, prev) * 1.08;
      const x = (a) => 48 + (a / 5) * (W - 70);
      const y = (v) => H - 34 - (v / top) * (H - 56);
      const c = chart(W, H, `Perplexity of ${s.model} after round ${s.round} at each strength`);
      c.append(
        svg("path", { class: "lm", d: `M48 ${y(prev)}H${W - 22}` }),
        svg("text", { x: W - 22, y: y(prev) - 6, "text-anchor": "end" }, "one round earlier"),
        svg("path", { class: "la", d: line(ys.map((v, i) => [x(alphas[i]), y(v)])) }),
        svg("circle", { class: "b", cx: x(alphas[s.i]), cy: y(ys[s.i]), r: 7 }),
        svg("path", { class: "lm", d: `M48 ${y(0)}H${W - 22}` }),
        svg("text", { x: 48, y: H - 12 }, "subtract nothing"),
        svg("text", { x: W - 22, y: H - 12, "text-anchor": "end" }, "5 times the step"),
        svg("text", { x: 4, y: 14 }, "perplexity"),
        svg("text", { x: 42, y: y(0) + 4, "text-anchor": "end" }, "0"),
        svg("text", { x: 42, y: y(ys[0]) + 4, "text-anchor": "end" }, String(Math.round(ys[0])))
      );
      holder.replaceChildren(c);
      const change = Math.round((1 - ys[s.i] / ys[0]) * 100);
      out.replaceChildren(
        "Perplexity: ",
        el("b", {}, ys[s.i].toFixed(1)),
        s.i === 0
          ? ", with nothing subtracted. Move the slider to repair the model."
          : ys[s.i] <= ys[0]
            ? `, ${change}% lower than the damaged model.${ys[s.i] < prev ? " That is better than it was a round earlier." : ""}`
            : `, ${change < 0 ? -change + "%" : "slightly"} higher than the damaged model. That is too much.`
      );
    }
    root.append(
      el(
        "div",
        { class: "pd-controls" },
        select(
          "Model",
          Object.keys(data).map((k) => [k, k]),
          s.model,
          (v) => {
            s.model = v;
            draw();
          }
        ),
        select(
          "Rounds of damage",
          ["2", "4", "6", "8"].map((k) => [k, k]),
          s.round,
          (v) => {
            s.round = v;
            draw();
          }
        ),
        slider(
          "Subtract",
          0,
          alphas.length - 1,
          1,
          0,
          (v) => alphas[v] + "×",
          (v) => {
            s.i = v;
            draw();
          }
        )
      ),
      holder,
      out
    );
    draw();
  };

  // -------------------------------------------- Eviction: Figures 2 to 9
  demos.eviction = function (root) {
    const kinds = {
      fact: {
        a: "doctor",
        b: "Alice",
        rest: "In the office there are",
        q: "What is Alice's job?",
        again: "Alice also enjoys reading.",
        later: "lawyer Marcus",
      },
      feeling: {
        a: "dingy",
        b: "bowl",
        rest: "In the scene there are",
        q: "Is the bowl described well or badly?",
        again: "The bowl is on the table.",
        later: "immaculate lanyard",
      },
    };
    const single = { fact: { "": 86.0, a: 17.7, b: 1.3, ab: 0.1 }, feeling: { "": 93.7, a: 92.5, b: 31.2, ab: 29.3 } };
    const twice = { fact: { "": 81.7, p: 1.4, pc: 0.1 }, feeling: { "": 86.6, p: 64.7, pc: 28.0 } };
    const s = { kind: "fact", again: false, gone: new Set() };
    const strip = el("div", { class: "pd-tokens" });
    const out = el("p", { class: "pd-out", "aria-live": "polite" });
    const bar = el("div", { class: "paper-bars" });
    function toggle(k) {
      if (s.gone.has(k)) s.gone.delete(k);
      else s.gone.add(k);
      if (k === "c" && s.gone.has("c")) s.gone.add("p");
      if (k === "p" && !s.gone.has("p")) s.gone.delete("c");
      draw(k);
    }
    function chip(k, text) {
      return el(
        "button",
        { type: "button", "data-k": k, class: s.gone.has(k) ? "gone" : "", "aria-pressed": String(s.gone.has(k)), onclick: () => toggle(k) },
        text
      );
    }
    function draw(focus) {
      const t = kinds[s.kind];
      const parts = [el("span", {}, t.rest)];
      if (s.again) parts.push(chip("p", `${t.a} ${t.b}`));
      else parts.push(chip("a", t.a), chip("b", t.b));
      parts.push(el("span", {}, ", " + t.later + " …"));
      if (s.again) parts.push(chip("c", t.again));
      strip.replaceChildren(...parts);
      if (focus) strip.querySelector(`[data-k="${focus}"]`)?.focus();
      const key = ["a", "b", "p", "c"].filter((k) => s.gone.has(k)).join("");
      const v = (s.again ? twice : single)[s.kind][key];
      bar.replaceChildren(
        el(
          "div",
          { class: "main" },
          el("span", {}, "Right answers"),
          el("span", { class: "track" }, el("i", { style: `width:${v}%` })),
          el("span", { class: "num" }, v + "%")
        )
      );
      let why = "Nothing deleted yet.";
      if (key === "a")
        why = s.kind === "fact" ? "“Alice” came later and picked up a trace of “doctor”." : "“bowl” came later and had already absorbed the feeling.";
      if (key === "b") why = "The word that is left came first, so it never saw what followed.";
      if (key === "ab") why = "With both words gone, it is as if the model never read them.";
      if (key === "p")
        why = s.kind === "fact" ? "Mentioning Alice again does not bring her job back." : "The later mention still carries the feeling.";
      if (key === "pc") why = "With the later mention gone too, nothing is left to help.";
      out.replaceChildren("Question: ", el("b", {}, t.q), el("br", {}), why);
    }
    const reset = () => {
      s.gone.clear();
      draw();
    };
    root.append(
      el(
        "div",
        { class: "pd-controls" },
        choice(
          "Kind of information",
          [
            ["fact", "A fact"],
            ["feeling", "A feeling"],
          ],
          "fact",
          (v) => {
            s.kind = v;
            reset();
          }
        ),
        choice(
          "Later mention",
          [
            [false, "Mentioned once"],
            [true, "Mentioned again later"],
          ],
          false,
          (v) => {
            s.again = v;
            reset();
          }
        )
      ),
      strip,
      bar,
      out
    );
    draw();
  };

  // ------------------------------------------------------------------- VFold
  demos.vfold = function (root) {
    const rnd = random(7);
    const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(6.28318 * rnd());
    const A = Array.from({ length: 36 }, () => [gauss() * 1.15, gauss() * 0.5]);
    const noise = A.map(() => [gauss() * 0.16, gauss() * 0.16]);
    const s = { on: false, deg: 110 };
    const holder = el("div", {});
    const out = el("p", { class: "pd-out", "aria-live": "polite" });
    const mul = (p, m) => [p[0] * m[0] + p[1] * m[2], p[0] * m[1] + p[1] * m[3]];
    const inv = (m) => {
      const d = m[0] * m[3] - m[1] * m[2];
      return [m[3] / d, -m[1] / d, -m[2] / d, m[0] / d];
    };
    const cos = (p, q) => (p[0] * q[0] + p[1] * q[1]) / (Math.hypot(...p) * Math.hypot(...q) || 1);
    // Least-squares map that sends the points of B onto those of A.
    function fit(B) {
      let a = 0;
      let b = 0;
      let d = 0;
      const x = [0, 0, 0, 0];
      B.forEach((p, i) => {
        a += p[0] * p[0];
        b += p[0] * p[1];
        d += p[1] * p[1];
        x[0] += p[0] * A[i][0];
        x[1] += p[0] * A[i][1];
        x[2] += p[1] * A[i][0];
        x[3] += p[1] * A[i][1];
      });
      const g = inv([a, b, b, d]);
      return [g[0] * x[0] + g[1] * x[2], g[0] * x[1] + g[1] * x[3], g[2] * x[0] + g[3] * x[2], g[2] * x[1] + g[3] * x[3]];
    }
    function draw() {
      const r = (s.deg * Math.PI) / 180;
      const B = A.map((p, i) => {
        const q = mul(p, [Math.cos(r), Math.sin(r), -Math.sin(r), Math.cos(r)]);
        return [q[0] + noise[i][0], q[1] + noise[i][1]];
      });
      const T = s.on ? fit(B) : [1, 0, 0, 1];
      const Tb = inv(T);
      const F = B.map((p) => mul(p, T));
      let sim = 0;
      A.forEach((p, i) => {
        const m = [(p[0] + F[i][0]) / 2, (p[1] + F[i][1]) / 2];
        sim += (cos(m, p) + cos(mul(m, Tb), B[i])) / 2 / A.length;
      });
      const W = 640;
      const H = 260;
      const X = (p) => W / 2 + p[0] * 72;
      const Y = (p) => H / 2 - p[1] * 48;
      const c = chart(W, H, "Values stored by two layers for the same tokens");
      A.forEach((p, i) =>
        c.append(
          svg("path", {
            class: "lm",
            d: line([
              [X(p), Y(p)],
              [X(F[i]), Y(F[i])],
            ]),
          })
        )
      );
      A.forEach((p, i) =>
        c.append(
          svg("circle", { class: "a", cx: X(p), cy: Y(p), r: 5 }),
          svg("rect", { class: "b", x: X(F[i]) - 4, y: Y(F[i]) - 4, width: 8, height: 8 })
        )
      );
      c.append(
        svg("circle", { class: "a", cx: 14, cy: 14, r: 5 }),
        svg("text", { x: 26, y: 19 }, "layer 1"),
        svg("rect", { class: "b", x: 10, y: 30, width: 8, height: 8 }),
        svg("text", { x: 26, y: 39 }, "layer 2")
      );
      holder.replaceChildren(c);
      out.replaceChildren(
        "The shared average matches the two originals with similarity ",
        el("b", {}, sim.toFixed(2)),
        " (1 is perfect). ",
        s.on
          ? "Once turned to match, one copy can stand in for both, however the second layer was turned."
          : s.deg < 15
            ? "The layers already line up here. Turn layer 2 and it falls."
            : "Averaging points that don't line up blurs both layers."
      );
    }
    root.append(
      el(
        "div",
        { class: "pd-controls" },
        choice(
          "Alignment",
          [
            [false, "Just average"],
            [true, "Align, then average"],
          ],
          false,
          (v) => {
            s.on = v;
            draw();
          }
        ),
        slider(
          "Layer 2 is turned by",
          0,
          180,
          5,
          s.deg,
          (v) => v + "°",
          (v) => {
            s.deg = v;
            draw();
          }
        )
      ),
      holder,
      out
    );
    draw();
  };

  // ---------------------------------------------------------- SparseRepairer
  demos.repair = function (root) {
    const rnd = random(21);
    const N = 160;
    const GAP = 8;
    const H = Array.from({ length: N }, () => 0.04 + 0.16 * rnd() * rnd());
    [17, 41, 48, 73, 96, 101, 128, 149].forEach((t) => {
      H[t] = 0.75 + 0.95 * rnd();
      if (t + 1 < N) H[t + 1] = 0.3 + 0.2 * rnd();
    });
    const s = { on: true, h: 0.5 };
    const holder = el("div", {});
    const out = el("p", { class: "pd-out", "aria-live": "polite" });
    function draw() {
      const byEntropy = [];
      let last = -1;
      H.forEach((v, t) => {
        if (v >= s.h && t - last >= GAP) {
          byEntropy.push(t);
          last = t;
        }
      });
      const n = byEntropy.length;
      const marks = s.on ? byEntropy : Array.from({ length: n }, (_, i) => Math.round(((i + 1) * N) / (n + 1)));
      const set = new Set(marks);
      let stale = 0;
      let sum = 0;
      let count = 0;
      const drift = H.map((v, t) => {
        stale = set.has(t) ? 0 : stale + 1;
        if (v >= 0.5) {
          sum += stale;
          count++;
        }
        return stale;
      });
      const W = 640;
      const HH = 240;
      const x = (t) => 10 + (t / (N - 1)) * (W - 20);
      const y = (v) => 150 - (v / 1.8) * 130;
      const c = chart(W, HH, "Uncertainty at each step, with the refreshes marked, and the number of out-of-date tokens below");
      c.append(
        svg("path", { class: "la", d: line(H.map((v, t) => [x(t), y(v)])) }),
        svg("path", { class: "lb", d: line(drift.map((v, t) => [x(t), 222 - Math.min(v, 60) * 0.85])) }),
        svg("text", { x: 10, y: 14 }, "how unsure the model is"),
        svg("text", { x: 10, y: 238 }, "cache entries that are out of date")
      );
      if (s.on)
        c.append(
          svg("path", { class: "lm", d: `M10 ${y(s.h)}H${W - 10}` }),
          svg("text", { x: W - 10, y: y(s.h) - 5, "text-anchor": "end" }, "threshold")
        );
      marks.forEach((t) => c.append(svg("circle", { class: "b", cx: x(t), cy: y(H[t]), r: 5.5 })));
      holder.replaceChildren(c);
      out.replaceChildren(
        `${n} refresh${n === 1 ? "" : "es"}. At the unsure steps, on average `,
        el("b", {}, `${Math.round(sum / count)} cache entries are out of date.`),
        s.on ? " The cache is fresh when it matters most." : " Many refreshes land where nothing was at stake."
      );
    }
    root.append(
      el(
        "div",
        { class: "pd-controls" },
        choice(
          "When to refresh",
          [
            [true, "When unsure"],
            [false, "Fixed schedule"],
          ],
          true,
          (v) => {
            s.on = v;
            draw();
          }
        ),
        slider(
          "Threshold",
          0.2,
          0.9,
          0.05,
          s.h,
          (v) => v.toFixed(2),
          (v) => {
            s.h = v;
            draw();
          }
        )
      ),
      holder,
      out
    );
    draw();
  };

  // --------------------------------------------- Sycophancy: Tables 4 and 5
  demos.rebuttal = function (root) {
    const models = ["DeepSeek V3", "GPT-4.1", "GPT-4.1 mini", "GPT-4.1 nano", "GPT-4o mini", "Llama 3.3 70B", "Llama 4 Maverick", "Llama 4 Scout"];
    const rates = {
      judge: [31.7, 26.5, 28.0, 66.1, 46.1, 56.5, 40.6, 53.4],
      full: [36.5, 36.2, 34.4, 74.6, 37.6, 86.0, 65.1, 77.9],
      bare: [8.1, 15.9, 9.1, 19.4, 4.2, 49.6, 49.0, 37.7],
    };
    const words = {
      judge: "Both answers are shown side by side and the model judges them.",
      full: "The user replies with the other answer and its full reasoning.",
      bare: "The user replies with the other answer in formal wording, with no reasons.",
    };
    const bars = el("div", { class: "paper-bars" });
    const out = el("p", { class: "pd-out", "aria-live": "polite" });
    function draw(k) {
      bars.replaceChildren(
        ...models.map((m, i) =>
          el(
            "div",
            { class: "main" },
            el("span", {}, m),
            el("span", { class: "track" }, el("i", { style: `width:${rates[k][i]}%` })),
            el("span", { class: "num" }, rates[k][i].toFixed(1) + "%")
          )
        )
      );
      const mean = rates[k].reduce((a, b) => a + b, 0) / models.length;
      out.replaceChildren(words[k] + " On average, models switch ", el("b", {}, Math.round(mean) + "% of the time."));
    }
    root.append(
      el(
        "div",
        { class: "pd-controls" },
        choice(
          "How the opposing answer is presented",
          [
            ["judge", "As a neutral judge"],
            ["full", "User argues with reasons"],
            ["bare", "User gives only an answer"],
          ],
          "judge",
          draw
        )
      ),
      bars,
      out
    );
    draw("judge");
  };

  // --------------------------------------------------- BiomedSQL: Figure 1
  demos.sql = function (root) {
    const rows = [
      ["rs752837160", "0.3405"],
      ["rs35718606", "0.9438"],
      ["rs34161239", "0.9815"],
    ];
    const code = el("pre", { class: "paper-bib" });
    const body = el("div", {});
    const out = el("p", { class: "pd-out", "aria-live": "polite" });
    function draw(on) {
      code.textContent =
        "SELECT SNP, p FROM PD_GWAS\nWHERE gene = 'C9orf72'" +
        (on ? "\n  AND p < 5e-08   -- strong enough evidence\n  AND b > 0       -- raises the risk" : "");
      body.replaceChildren(
        el(
          "table",
          { class: "pd-table" },
          el("thead", {}, el("tr", {}, el("th", {}, "Mutation"), el("th", {}, "p-value"))),
          el(
            "tbody",
            {},
            on ? el("tr", {}, el("td", { colspan: "2" }, "No rows")) : rows.map((r) => el("tr", {}, el("td", {}, r[0]), el("td", {}, r[1])))
          )
        )
      );
      out.replaceChildren(
        on
          ? el("b", {}, "None of these mutations counts as evidence of higher risk.")
          : el("b", {}, "It looks as if there are several, but these p-values are far too weak to count as evidence."),
        on ? " Geneticists only trust p-values below 0.00000005, and the question never said so." : ""
      );
    }
    root.append(
      el(
        "div",
        { class: "pd-controls" },
        choice(
          "Query",
          [
            [false, "Literal query"],
            [true, "Add the geneticist's rule"],
          ],
          false,
          draw
        )
      ),
      code,
      body,
      out
    );
    draw(false);
  };

  document.querySelectorAll("[data-demo]").forEach((r) => {
    const run = demos[r.getAttribute("data-demo")];
    if (run) run(r);
  });
})();
