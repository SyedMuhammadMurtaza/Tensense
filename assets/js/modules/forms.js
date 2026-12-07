/* =========================================================
   Contact + newsletter forms
   Validate in the browser, then POST JSON to the Vercel functions:
   - #contactForm    → /apicontact.html
   - #newsletterForm → /api/subscribe
   ========================================================= */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setStatus(form, text, type) {
  const el = form.querySelector(".form-status");
  if (!el) return;
  el.textContent = text;
  el.classList.toggle("is-error", type === "error");
  el.classList.toggle("is-success", type === "success");
}

function markInvalid(field, invalid) {
  if (invalid) field.setAttribute("aria-invalid", "true");
  else field.removeAttribute("aria-invalid");
}

async function send(url, data) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  let body = {};
  try { body = await res.json(); } catch { /* non-JSON response */ }
  if (!res.ok || !body.ok) throw new Error(body.error || "Something went wrong. Please try again.");
  return body;
}

function wireForm(form, { url, required, success, validate }) {
  if (!form) return;
  const button = form.querySelector("button[type=submit]");

  form.addEventListener("input", (e) => markInvalid(e.target, false));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (data.website) return; // honeypot filled: a bot

    let firstBad = null;
    required.forEach((name) => {
      const field = form.elements[name];
      const bad = !String(data[name] || "").trim() || (name === "email" && !EMAIL_RE.test(data.email));
      markInvalid(field, bad);
      if (bad && !firstBad) firstBad = field;
    });
    const custom = validate && validate(data);
    if (firstBad || custom) {
      setStatus(form, custom || "Please fill in the highlighted fields.", "error");
      (firstBad || form.elements[0]).focus();
      return;
    }

    button.disabled = true;
    setStatus(form, "Sending…");
    try {
      await send(url, data);
      form.reset();
      setStatus(form, success, "success");
    } catch (err) {
      setStatus(form, err.message, "error");
    } finally {
      button.disabled = false;
    }
  });
}

export function initForms() {
  wireForm(document.getElementById("contactForm"), {
    url: "/apicontact.html",
    required: ["name", "email", "message"],
    success: "Thanks! We'll contact you within one business day.",
  });

  wireForm(document.getElementById("newsletterForm"), {
    url: "/api/subscribe",
    required: ["email"],
    success: "You're in. Watch your inbox.",
  });
}
