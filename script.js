// Museum of Humanity: navigation and activities
(function () {
  const rooms = ["lobby", "body", "work", "variation", "culture", "exit"];

  // ---------- Navigation ----------
  function show(name) {
    if (!rooms.includes(name)) name = "lobby";
    document.querySelectorAll(".room").forEach(r => { r.hidden = r.dataset.room !== name; });
    document.querySelectorAll(".topnav a").forEach(a => a.classList.toggle("active", a.dataset.go === name));
    if (location.hash !== "#" + name) history.replaceState(null, "", "#" + name);
    window.scrollTo(0, 0);
  }
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-go]");
    if (!t) return;
    e.preventDefault();
    show(t.dataset.go);
  });
  window.addEventListener("hashchange", () => show(location.hash.slice(1)));

  const el = (tag, attrs = {}, html = "") => {
    const n = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
    n.innerHTML = html;
    return n;
  };

  // ---------- Gallery I: Built to Run ----------
  const parts = [
    ["Achilles tendon", "A long, springy tendon in the heel stores energy with each stride and releases it like a spring. Chimpanzees have a very short one."],
    ["Arched foot", "The arch of the foot works as another spring, cutting the energy each running step costs."],
    ["Gluteus maximus", "Our big butt muscle does little during walking but works hard during running, keeping the body from pitching forward."],
    ["Nuchal ligament", "A ligament at the back of the neck keeps the head steady while running. Running animals like dogs and horses have one too, and chimps don't."],
    ["Sweat glands", "Humans have millions of sweat glands and very little body hair, so we cool off by sweating. That lets us keep moving in heat that would make other mammals overheat."],
    ["Long legs", "Long legs relative to body size make each stride longer and more efficient."]
  ];
  const bodygrid = document.getElementById("bodygrid");
  const bodyinfo = document.getElementById("bodyinfo");
  const bodyprog = document.getElementById("bodyprogress");
  const seen = new Set();
  parts.forEach(([name, info]) => {
    const b = el("button", { class: "chipbtn", type: "button" }, name);
    b.addEventListener("click", () => {
      seen.add(name);
      b.classList.add("seen");
      bodyinfo.innerHTML = `<p><b>${name}.</b> ${info}</p>`;
      bodyprog.textContent = seen.size === parts.length
        ? "You found all six. Together they make a body built for distance (Bramble and Lieberman 2004)."
        : `${seen.size} of ${parts.length} explored`;
    });
    bodygrid.appendChild(b);
  });

  // ---------- Gallery I: Human, chimp, or both ----------
  const quiz = [
    ["Uses tools", "Both", "Chimpanzees use sticks to fish for termites and stones to crack nuts. Tool use is shared."],
    ["Learns traditions from their group", "Both", "Different chimp communities have different traditions (Whiten et al. 1999)."],
    ["Cools off mainly by sweating", "Human", "This is part of the human endurance-running package."],
    ["Shares over 99% of protein sequences with the other", "Both", "King and Wilson (1975) found human and chimp proteins more than 99% identical. The similarity goes both ways."],
    ["Points just to share interest with others", "Human", "Human infants point to share attention. Apes rarely do this with each other (Tomasello et al. 2005)."]
  ];
  const quizEl = document.getElementById("quiz1");
  quiz.forEach(([q, ans, why]) => {
    const wrap = el("div", { class: "q" });
    wrap.appendChild(el("div", { class: "qtext" }, q));
    const opts = el("div", { class: "opts" });
    const fb = el("div", { class: "fb", "aria-live": "polite" });
    ["Human", "Chimp", "Both"].forEach(o => {
      const b = el("button", { class: "chipbtn", type: "button" }, o);
      b.addEventListener("click", () => {
        opts.querySelectorAll("button").forEach(x => x.classList.remove("sel"));
        b.classList.add("sel");
        fb.innerHTML = o === ans
          ? `<span class="right">Correct.</span> ${why}`
          : `<span class="wrong">Not quite. The answer is ${ans}.</span> ${why}`;
      });
      opts.appendChild(b);
    });
    wrap.append(opts, fb);
    quizEl.appendChild(wrap);
  });

  // ---------- Gallery II: Myth or Evidence ----------
  const statements = [
    ["Only men hunted in the Paleolithic.", "Myth", "Neanderthal women and men show the same hunting injuries (Ocobock and Lacy)."],
    ["A 9,000-year-old female hunter was buried with big-game hunting tools in Peru.", "Evidence", "That is the Wilamaya Patjxa burial (Haas et al. 2020)."],
    ["Pregnancy and childcare stopped women from hunting.", "Myth", "Agta women in the Philippines keep hunting during pregnancy and while raising children."],
    ["Women hunted in about 79% of the cultures in one ethnographic reanalysis.", "Evidence", "Earlier researchers often left this out (Ocobock and Lacy)."],
    ["Burials show sex differences in grave goods throughout the Paleolithic.", "Myth", "Those differences show up mainly after agriculture."],
    ["Estrogen helps bodies burn fat, which supports endurance.", "Evidence", "Ocobock and Lacy argue this may make female bodies well suited to endurance."]
  ];
  const sorter = document.getElementById("sorter");
  const sortprog = document.getElementById("sortprogress");
  let correct = 0, answered = 0;
  statements.forEach(([s, ans, why]) => {
    const item = el("div", { class: "item" });
    item.appendChild(el("div", { class: "stmt" }, s));
    const opts = el("div", { class: "opts" });
    const fb = el("div", { class: "fb", "aria-live": "polite" });
    let done = false;
    ["Myth", "Evidence"].forEach(o => {
      const b = el("button", { class: "chipbtn", type: "button" }, o);
      b.addEventListener("click", () => {
        opts.querySelectorAll("button").forEach(x => x.classList.remove("sel"));
        b.classList.add("sel");
        const ok = o === ans;
        if (!done) { done = true; answered++; if (ok) correct++; }
        fb.innerHTML = ok ? `<span class="right">Right: ${ans}.</span> ${why}` : `<span class="wrong">That one is ${ans.toLowerCase()}.</span> ${why}`;
        sortprog.textContent = answered === statements.length
          ? `You got ${correct} of ${statements.length} on the first try.`
          : `${answered} of ${statements.length} sorted`;
      });
      opts.appendChild(b);
    });
    opts.style.display = "flex"; opts.style.gap = "6px";
    item.append(opts, fb);
    sorter.appendChild(item);
  });

  // ---------- Gallery III: Where is the variation ----------
  const svg = document.getElementById("dots");
  const NS = "http://www.w3.org/2000/svg";
  const regions = ["Africa", "Europe", "Asia", "Americas"];
  // Colors stand in for trait values; every region gets almost the full range,
  // and Africa gets the widest range (most diversity).
  const palette = ["#c0392b", "#e67e22", "#f1c40f", "#27ae60", "#2980b9", "#8e44ad", "#16a085", "#d35400"];
  let seed = 7;
  const rand = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const people = [];
  regions.forEach((r, ri) => {
    const range = ri === 0 ? palette.length : palette.length - 2;
    for (let i = 0; i < 24; i++) {
      people.push({ r: ri, color: palette[Math.floor(rand() * range)], mx: 20 + rand() * 560, my: 20 + rand() * 220 });
    }
  });
  const labels = [];
  regions.forEach((r, ri) => {
    const t = document.createElementNS(NS, "text");
    t.setAttribute("x", 75 + ri * 150); t.setAttribute("y", 22); t.setAttribute("text-anchor", "middle");
    t.textContent = r; t.style.opacity = 0; t.style.transition = "opacity .6s";
    svg.appendChild(t); labels.push(t);
  });
  const counts = [0, 0, 0, 0];
  people.forEach(p => {
    const k = counts[p.r]++;
    p.gx = 30 + p.r * 150 + (k % 5) * 22;
    p.gy = 50 + Math.floor(k / 5) * 40;
    const c = document.createElementNS(NS, "circle");
    c.setAttribute("r", 8); c.setAttribute("fill", p.color); c.setAttribute("cx", p.mx); c.setAttribute("cy", p.my);
    p.node = c; svg.appendChild(c);
  });
  const cap = document.getElementById("dotsCaption");
  const mixBtn = document.getElementById("dotsMix"), grpBtn = document.getElementById("dotsGroup");
  function mix() {
    people.forEach(p => { p.node.setAttribute("cx", p.mx); p.node.setAttribute("cy", p.my); });
    labels.forEach(l => l.style.opacity = 0);
    mixBtn.classList.add("on"); grpBtn.classList.remove("on");
    cap.textContent = "Everyone, mixed together. Notice the range of colors.";
  }
  function group() {
    people.forEach(p => { p.node.setAttribute("cx", p.gx); p.node.setAttribute("cy", p.gy); });
    labels.forEach(l => l.style.opacity = 1);
    grpBtn.classList.add("on"); mixBtn.classList.remove("on");
    cap.textContent = "Grouped by region, almost every color still shows up in every group, and Africa has the widest range. Most human variation is found within groups, not between them (Tishkoff and Kidd 2004). This is a simplified model.";
  }
  mixBtn.addEventListener("click", mix);
  grpBtn.addEventListener("click", group);
  mix();

  // ---------- Gallery III: Myth cards ----------
  const myths = [
    ["Myth: Some races are born better athletes.", "Basketball was led by Jewish American and Irish American teams in the 1930s, and the NBA first excluded Black players. Who dominates a sport follows opportunity and culture. Athletic ability involves many genes plus environment (Goodman and Graves)."],
    ["Myth: IQ differences between races are genetic.", "Genome studies find that genes explain only a small part of differences in test scores between populations. Schools, nutrition, toxins, and stress explain much more (Goodman and Graves)."],
    ["Myth: Health gaps come from race genes.", "Racism causes chronic stress that wears down the body, which Geronimus calls \"weathering.\" Those effects can start before birth (Kuzawa and Sweet 2009)."]
  ];
  const flips = document.getElementById("flips");
  myths.forEach(([front, back]) => {
    const card = el("button", { class: "flip", type: "button", "aria-pressed": "false" },
      `<div class="flip-inner"><div class="face front"><b>${front}</b><span style="margin-top:8px;font-size:.85rem">Tap to see the evidence</span></div><div class="face back">${back}</div></div>`);
    card.addEventListener("click", () => {
      card.classList.toggle("flipped");
      card.setAttribute("aria-pressed", card.classList.contains("flipped"));
    });
    flips.appendChild(card);
  });

  // ---------- Gallery IV: Who raises the baby ----------
  const helpers = [
    ["👩 Mother", "Mothers do the most care, but Hrdy argues human mothers could not raise children alone. Our babies need too much for too long."],
    ["👨 Father", "Human fathers often provide food, protection, and care, which is rare among great apes."],
    ["👵 Grandmother", "Grandmothers past childbearing age often gather food and care for grandchildren, freeing mothers to have more babies."],
    ["🧒 Older siblings", "Older children carry, watch, and play with babies. They also learn how to be caregivers themselves."],
    ["🧑‍🤝‍🧑 Aunts, uncles and friends", "In many societies babies are passed among many trusted adults. Hrdy calls these helpers \"alloparents.\""]
  ];
  const village = document.getElementById("village");
  const vinfo = document.getElementById("villageinfo");
  const added = new Set();
  helpers.forEach(([name, info]) => {
    const b = el("button", { class: "chipbtn", type: "button" }, name);
    b.addEventListener("click", () => {
      added.add(name); b.classList.add("seen");
      let html = `<p><b>${name}.</b> ${info}</p>`;
      if (added.size === helpers.length) {
        html += `<p style="margin-top:8px"><b>👶 Full village.</b> Hrdy argues that a baby who had to win over many caregivers needed to read faces and minds. Cooperative child-rearing may be one root of the shared minds that set humans apart.</p>`;
      }
      vinfo.innerHTML = html;
    });
    village.appendChild(b);
  });

  // ---------- Exit: Guestbook ----------
  const ideas = {
    "Shared biology": "We share more than 99% of our protein sequences with chimpanzees, and nearly all our DNA with each other (King and Wilson 1975).",
    "Endurance bodies": "Our bodies evolved to travel long distances, and that belongs to everyone (Bramble and Lieberman 2004).",
    "Flexible work": "In the deep past, women and men shared the work, including hunting (Haas et al. 2020; Ocobock and Lacy).",
    "One human family": "Human variation is real but doesn't come in races. Most of it is shared everywhere (Tishkoff and Kidd 2004).",
    "Stories we tell": "Humans invent categories like race and gender roles, and those stories shape real bodies (Kuzawa and Sweet 2009).",
    "Culture": "Like chimpanzees, we learn traditions, but we build on them together over generations (Whiten et al. 1999).",
    "Shared minds": "We are driven to share attention and goals with each other (Tomasello et al. 2005).",
    "Raising children together": "It takes many caregivers to raise a human child (Hrdy 2009)."
  };
  const chips = document.getElementById("chips");
  const summary = document.getElementById("summary");
  const picked = [];
  Object.keys(ideas).forEach(k => {
    const b = el("button", { class: "chipbtn", type: "button", "aria-pressed": "false" }, k);
    b.addEventListener("click", () => {
      const i = picked.indexOf(k);
      if (i >= 0) picked.splice(i, 1);
      else { if (picked.length === 3) return; picked.push(k); }
      chips.querySelectorAll("button").forEach(x => {
        const on = picked.includes(x.textContent);
        x.classList.toggle("sel", on); x.setAttribute("aria-pressed", on);
      });
      summary.innerHTML = picked.length
        ? `<p><b>Your answer:</b> being human means ${picked.map(p => p.toLowerCase()).join(", ")}.</p>` +
          picked.map(p => `<div class="card"><b>${p}.</b> ${ideas[p]}</div>`).join("")
        : "";
    });
    chips.appendChild(b);
  });

  show(location.hash.slice(1) || "lobby");
})();
