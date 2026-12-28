// Welcome popup injected into every HRMS page. It opens once per browser session and posts to /api/lead.
export const HRMS_WELCOME_POPUP = `
<style>
#uw-popup[hidden]{display:none!important}
#uw-popup{position:fixed;inset:0;z-index:100;background:rgba(15,23,42,.62);display:flex;align-items:center;justify-content:center;padding:20px;font-family:'Plus Jakarta Sans',Inter,sans-serif}
#uw-popup .uw-card{position:relative;width:100%;max-width:460px;max-height:calc(100vh - 40px);overflow:auto;background:#FFFFFF;border-radius:22px;padding:24px 26px;box-shadow:0 30px 80px rgba(15,23,42,.35)}
#uw-popup .uw-x{position:absolute;top:14px;right:14px;width:36px;height:36px;border-radius:999px;border:1px solid #E4E7EC;background:#fff;color:#475467;font-size:20px;line-height:1;cursor:pointer}
#uw-popup .uw-kicker{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#FE8A07}
#uw-popup h2{margin:6px 0 4px;font-size:22px;line-height:1.15;font-weight:700;letter-spacing:-.02em;color:#0F172A}
#uw-popup p.uw-sub{margin:0 0 14px;font-size:14px;line-height:1.55;color:#475467}
#uw-popup form{display:flex;flex-direction:column;gap:9px}
#uw-popup .uw-row{display:grid;grid-template-columns:1fr 1fr;gap:9px}
#uw-popup label{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:700;color:#0F172A}
#uw-popup input,#uw-popup select{height:40px;border-radius:12px;border:1px solid #D0D5DD;background:#fff;padding:0 14px;font:inherit;font-size:15px;font-weight:500;color:#0F172A}
#uw-popup input:focus,#uw-popup select:focus{outline:2px solid #FE8A07;outline-offset:1px}
#uw-popup .uw-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
#uw-popup .uw-btn{height:46px;margin-top:4px;border:0;border-radius:14px;background:#FE8A07;color:#0F172A;font:inherit;font-size:15px;font-weight:800;cursor:pointer}
#uw-popup .uw-btn:disabled{opacity:.7;cursor:not-allowed}
#uw-popup .uw-later{margin-top:0;border:0;background:none;color:#667085;font:inherit;font-size:13px;font-weight:600;cursor:pointer;text-decoration:underline}
#uw-popup .uw-msg{min-height:18px;font-size:13px;font-weight:600;color:#B42318}
#uw-popup .uw-done{text-align:center;padding:24px 0}
#uw-popup .uw-done strong{display:block;font-size:20px;color:#0F172A;margin-bottom:6px}
#uw-popup .uw-done span{font-size:14px;color:#475467}
</style>
<div id="uw-popup" hidden role="dialog" aria-modal="true" aria-labelledby="uw-title">
  <div class="uw-card">
    <button type="button" class="uw-x" data-uw-close aria-label="Close">&times;</button>
    <div class="uw-kicker">Welcome to Uptrix HRMS</div>
    <h2 id="uw-title">See HR, IT and Finance work as one.</h2>
    <p class="uw-sub">Tell us about your team and we will book a short live demo.</p>
    <form id="uw-form" novalidate>
      <label>Name*<input name="name" type="text" autocomplete="name" placeholder="Your name"></label>
      <label>Work email*<input name="email" type="email" autocomplete="email" placeholder="you@company.com"></label>
      <label>Company name*<input name="company" type="text" autocomplete="organization" placeholder="Your company"></label>
      <label>Company location*<input name="location" type="text" autocomplete="address-level2" placeholder="City, country"></label>
      <div class="uw-row">
        <label>Phone number<input name="phone" type="tel" autocomplete="tel" placeholder="+91 98765 43210"></label>
        <label>Interested in
          <select name="interest">
            <option>HR Suite</option>
            <option>IT Suite</option>
            <option>Finance Suite</option>
            <option>All of them</option>
          </select>
        </label>
      </div>
      <input class="uw-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="uw-msg" id="uw-msg" role="alert"></div>
      <button type="submit" class="uw-btn">Book my demo</button>
      <button type="button" class="uw-later" data-uw-close>Maybe later</button>
    </form>
    <div class="uw-done" id="uw-done" hidden>
      <strong>Thanks, we will be in touch.</strong>
      <span>Our team will reach out to book your demo.</span>
    </div>
  </div>
</div>
<script>
(function () {
  var KEY = "uptrix-welcome-seen";
  var box = document.getElementById("uw-popup");
  if (!box) return;
  var form = document.getElementById("uw-form");
  var msg = document.getElementById("uw-msg");
  var btn = form.querySelector("button[type=submit]");
  function open() { box.hidden = false; document.body.style.overflow = "hidden"; }
  function close() {
    box.hidden = true;
    document.body.style.overflow = "";
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
  }
  var seen = false;
  try { seen = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
  if (!seen) setTimeout(open, 1200);
  box.addEventListener("click", function (e) {
    if (e.target === box || e.target.hasAttribute("data-uw-close")) close();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !box.hidden) close();
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    msg.textContent = "";
    var d = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      company: form.company.value.trim(),
      location: form.location.value.trim(),
      phone: form.phone.value.trim(),
      businessType: form.interest.value,
      solveProblem: "Welcome popup enquiry. Interested in: " + form.interest.value + ".",
      source: "HRMS Welcome Popup",
      pageUrl: location.href,
      website: form.website.value
    };
    if (!d.name) { msg.textContent = "Please enter your name."; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) { msg.textContent = "Please enter a valid work email."; return; }
    if (!d.company) { msg.textContent = "Please enter your company name."; return; }
    if (!d.location) { msg.textContent = "Please enter your company location."; return; }
    if (d.phone && !/^[+\d][\d\s-]{6,}$/.test(d.phone)) { msg.textContent = "Please enter a valid phone number."; return; }
    btn.disabled = true;
    btn.textContent = "Sending...";
    fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(d)
    })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (res) {
        if (res.ok) {
          form.hidden = true;
          document.getElementById("uw-done").hidden = false;
          try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
        } else {
          msg.textContent = res.error || "Something went wrong. Please try again.";
          btn.disabled = false;
          btn.textContent = "Book my demo";
        }
      })
      .catch(function () {
        msg.textContent = "Network error. Please try again.";
        btn.disabled = false;
        btn.textContent = "Book my demo";
      });
  });
})();
</script>
`;
