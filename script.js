// WHATSAPP: add your number with country code, no plus sign, e.g. "923001234567"
const WA_NUMBER = "";
const WA_TEXT = "Hi MOTION STUDIO, I'd like to request a pilot.";
const toast = document.getElementById("toast");

document.querySelectorAll("[data-wa]").forEach((a) => {
  if (WA_NUMBER) {
    a.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(WA_TEXT);
    a.target = "_blank";
    a.rel = "noopener";
  } else {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2200);
    });
  }
});

const $ = (id) => document.getElementById(id);

// before and after toggle
const CMP = [
  [
    ["Guards watch many screens", "One person, dozens of feeds, hours at a time."],
    ["Alerts for every shadow", "Motion alarms go off so often that staff ignore them."],
    ["Finding a clip is slow", "Manual playback through hours of footage."],
    ["Tied to one camera brand", "Analytics often work only with their own cameras."]
  ],
  [
    ["AI marks real events", "Guards respond to alerts, not to feeds."],
    ["Rules reduce the noise", "Zones and dwell time cut alerts that do not matter."],
    ["Review on a timeline", "Open any incident and its clip in seconds."],
    ["Works across brands", "Use the cameras you already own. Data stays on site."]
  ]
];

function setCmp(i) {
  $("t0").setAttribute("aria-selected", i == 0);
  $("t1").setAttribute("aria-selected", i == 1);
  const u = $("cmp");
  u.className = "cmp" + (i ? " after" : "");
  u.innerHTML = CMP[i].map((r) => "<li><b>" + r[0] + "</b><span>" + r[1] + "</span></li>").join("");
}

$("t0").onclick = () => setCmp(0);
$("t1").onclick = () => setCmp(1);
setCmp(0);

// where it can be used
const I = {
  bank: '<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  shop: '<path d="M3 4h2l2.4 11h10.2l2-8H6.4"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/>',
  mall: '<path d="M4 21V5l8-2 8 2v16M4 21h16M9 9h2M13 9h2M9 13h2M13 13h2M10 21v-4h4v4"/>',
  home: '<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',
  hosp: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 8v8M8 12h8"/>',
  food: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-2.500 5-2 8h2v10"/>'
};

const U = [
  [
    "bank",
    "Banks",
    [
      "Flags customers who stay at a counter or ATM far longer than usual",
      "Alerts for entry to vaults or staff areas after hours",
      "Connects to alarms and door locks",
      "Footage stays on the bank's own server"
    ]
  ],
  [
    "shop",
    "Supermarkets",
    [
      "Warns when checkout queues grow too long",
      "Alerts for after-hours entry to stockrooms",
      "Lets managers find an incident clip in seconds",
      "Marked repeat offenders trigger an alert, confirmed by a person"
    ]
  ],
  [
    "mall",
    "Malls",
    [
      "Crowd alerts for corridors, entrances and food courts",
      "Guards get WhatsApp alerts with the clip",
      "Restricted-area alerts for service corridors",
      "Lost-child and parking analytics are planned"
    ]
  ],
  [
    "home",
    "Housing societies",
    [
      "Gate and perimeter intrusion alerts at night",
      "Vehicle and visitor logs are planned",
      "Fewer screens for guards to watch",
      "One dashboard across many cameras"
    ]
  ],
  [
    "hosp",
    "Hospitals",
    [
      "Alerts for restricted areas like pharmacy and storage",
      "Crowding warnings in waiting areas",
      "After-hours door and corridor monitoring",
      "Privacy first: data stays on site"
    ]
  ],
  [
    "food",
    "Restaurants",
    [
      "Alerts when someone enters the kitchen or stock room after closing",
      "Queue and crowd alerts at peak hours",
      "Counter activity review on a timeline",
      "Low-cost setup through a local installer"
    ]
  ]
];

$("tabs").innerHTML = U.map(
  (u, i) =>
    '<button role="tab" data-i="' +
    i +
    '" aria-selected="' +
    (i == 0) +
    '"><svg viewBox="0 0 24 24" aria-hidden="true">' +
    I[u[0]] +
    "</svg>" +
    u[1] +
    "</button>"
).join("");

function showUse(i) {
  const u = U[i];
  document.querySelectorAll("#tabs button").forEach((b, j) => b.setAttribute("aria-selected", j == i));
  const p = $("panel");
  p.style.animation = "none";
  p.offsetHeight;
  p.style.animation = "";
  p.innerHTML =
    "<div><h3>" + u[1] + "</h3></div><ul>" + u[2].map((x) => "<li>" + x + "</li>").join("") + "</ul>";
}

$("tabs").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) showUse(+b.dataset.i);
};
showUse(0);

// camera-tracking background
const cv = $("cam");
const cx = cv.getContext("2d");
let W, H, DPR = 1, mx = -1, my = -1, boxes = [], t0 = performance.now();
const LAB = ["person", "person", "person", "vehicle", "bag", "person", "person"];

function size() {
  DPR = Math.min(devicePixelRatio || 1, 2);
  W = cv.clientWidth;
  H = cv.clientHeight;
  cv.width = W * DPR;
  cv.height = H * DPR;
  cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  boxes = LAB.map((l, i) => {
    const v = l == "vehicle";
    const w = v ? 120 : 46;
    const h = v ? 60 : 104;
    return {
      l,
      x: Math.random() * W,
      y: H * 0.45 + Math.random() * H * 0.4,
      w,
      h,
      vx: (Math.random() * 0.7 + 0.25) * (i % 2 ? 1 : -1) * (v ? 1.6 : 1),
      c: (0.9 + Math.random() * 0.09).toFixed(2)
    };
  });
}

addEventListener("resize", size);
size();

cv.parentElement.addEventListener("pointermove", (e) => {
  const r = cv.getBoundingClientRect();
  mx = e.clientX - r.left;
  my = e.clientY - r.top;
});

cv.parentElement.addEventListener("pointerleave", () => {
  mx = my = -1;
});

function br(x, y, w, h, s, col) {
  cx.strokeStyle = col;
  cx.lineWidth = 2;
  cx.beginPath();
  [
    [x, y, 1, 1],
    [x + w, y, -1, 1],
    [x, y + h, 1, -1],
    [x + w, y + h, -1, -1]
  ].forEach((c) => {
    cx.moveTo(c[0] + c[2] * s, c[1]);
    cx.lineTo(c[0], c[1]);
    cx.lineTo(c[0], c[1] + c[3] * s);
  });
  cx.stroke();
}

function frame(now) {
  const s = (now - t0) / 1000;
  cx.clearRect(0, 0, W, H);
  cx.strokeStyle = "rgba(255,255,255,.06)";
  cx.lineWidth = 1;
  cx.beginPath();
  for (let x = 0; x < W; x += 64) {
    cx.moveTo(x, 0);
    cx.lineTo(x, H);
  }
  for (let y = 0; y < H; y += 64) {
    cx.moveTo(0, y);
    cx.lineTo(W, y);
  }
  cx.stroke();

  const bx = ((s * 140) % (W + 200)) - 100;
  const g = cx.createLinearGradient(bx - 80, 0, bx, 0);
  g.addColorStop(0, "rgba(255,176,32,0)");
  g.addColorStop(1, "rgba(255,176,32,.18)");
  cx.fillStyle = g;
  cx.fillRect(bx - 80, 0, 80, H);
  cx.fillStyle = "rgba(255,176,32,.7)";
  cx.fillRect(bx, 0, 1.5, H);

  boxes.forEach((b) => {
    b.x += b.vx;
    if (b.x > W + 60) b.x = -b.w - 20;
    if (b.x < -b.w - 60) b.x = W + 20;
    const near = mx >= 0 && Math.hypot(mx - (b.x + b.w / 2), my - (b.y + b.h / 2)) < 140;
    const col = near ? "#FFB020" : "rgba(255,255,255,.55)";
    cx.fillStyle = "rgba(255,255,255,.05)";
    if (b.l == "vehicle") {
      cx.fillRect(b.x + 4, b.y + 16, b.w - 8, b.h - 26);
    } else {
      cx.beginPath();
      cx.arc(b.x + b.w / 2, b.y + 16, 10, 0, 7);
      cx.fill();
      cx.fillRect(b.x + 10, b.y + 30, b.w - 20, b.h - 34);
    }
    br(b.x, b.y, b.w, b.h, 10, col);
    cx.fillStyle = col;
    cx.font = '500 11px "Space Grotesk",sans-serif';
    cx.fillText(b.l + " " + b.c, b.x, b.y - 6);
  });

  if (mx >= 0) {
    cx.strokeStyle = "#FFB020";
    cx.lineWidth = 1.5;
    br(mx - 34, my - 34, 68, 68, 16, "#FFB020");
    cx.beginPath();
    cx.moveTo(mx - 8, my);
    cx.lineTo(mx + 8, my);
    cx.moveTo(mx, my - 8);
    cx.lineTo(mx, my + 8);
    cx.stroke();
    cx.fillStyle = "#FFB020";
    cx.font = '600 12px "Space Grotesk",sans-serif';
    cx.fillText("tracking you", mx + 42, my + 4);
  }

  const q = Math.floor(s);
  $("tc").textContent =
    "REC 00:" +
    String(Math.floor(q / 60) % 60).padStart(2, "0") +
    ":" +
    String(q % 60).padStart(2, "0") +
    " · CAM 01";
  requestAnimationFrame(frame);
}

if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
  requestAnimationFrame(frame);
} else {
  frame(t0);
}

// opening: write the name, type the line, reveal the page
const line = "One AI layer. Six jobs done for your guards.";

function reveal() {
  $("hdr").classList.add("show");
  $("cta").classList.add("show");
}

if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
  $("type").textContent = line;
  reveal();
} else {
  let on = false;
  const go = () => {
    if (on) return;
    on = true;
    $("hero").classList.add("go");
    setTimeout(() => {
      let i = 0;
      (function t() {
        $("type").textContent = line.slice(0, ++i);
        if (i < line.length) setTimeout(t, 42);
        else reveal();
      })();
    }, 4300);
  };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go);
  setTimeout(go, 1500);
}

// services cards expand/collapse
document.querySelectorAll(".svc-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") === "true";
    const panel = $(btn.getAttribute("aria-controls"));
    btn.setAttribute("aria-expanded", String(!open));
    if (panel) panel.hidden = open;
  });
});
