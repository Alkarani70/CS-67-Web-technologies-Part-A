(function () {
  // Mobile navigation toggle
  const btn = document.getElementById("navToggle");
  const nav = document.getElementById("nav");

  if (btn && nav) {
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        if (nav.classList.contains("open")) {
          nav.classList.remove("open");
          btn.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  // Project filter
  const select = document.getElementById("filterSelect");
  const grid = document.getElementById("projectGrid");

  if (select && grid) {
    select.addEventListener("change", () => {
      const value = select.value;
      const cards = grid.querySelectorAll(".proj");

      cards.forEach((card) => {
        const tag = card.getAttribute("data-tag");
        const show = value === "all" || tag === value;
        card.style.display = show ? "" : "none";
      });
    });
  }

  // Form validation
  const form = document.getElementById("devForm");
  if (!form) return;

  const n = document.getElementById("devName");
  const e = document.getElementById("devEmail");
  const m = document.getElementById("devMsg");

  const ne = document.getElementById("devNameErr");
  const ee = document.getElementById("devEmailErr");
  const me = document.getElementById("devMsgErr");
  const st = document.getElementById("devStatus");

  function validEmail(x) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(x).trim());
  }
  function setErr(el, msg) {
    el.textContent = msg;
  }

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();

    if (st) st.textContent = "";
    setErr(ne, "");
    setErr(ee, "");
    setErr(me, "");

    let ok = true;

    if (n.value.trim().length < 2) {
      setErr(ne, "Please enter your name (at least 2 characters).");
      ok = false;
    }
    if (!validEmail(e.value)) {
      setErr(ee, "Please enter a valid email address.");
      ok = false;
    }
    if (m.value.trim().length < 12) {
      setErr(me, "Please write a longer message (minimum 12 characters).");
      ok = false;
    }

    if (!ok) return;

    if (st) st.textContent = "Validated successfully (demo only — no backend submission required).";
    form.reset();
  });
})();
