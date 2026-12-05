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

  show(location.hash.slice(1) || "lobby");
})();
