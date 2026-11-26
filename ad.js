/* BLACK FRIDAY AD — shows as a pop-up when someone opens the site, on Friday 27 November 2026 ONLY.
   To preview it any day, open the site with  ?ad=preview  at the end of the address.
   To remove it later, delete this file and the one <script src="ad.js"> line in index.html. */
(function () {
  'use strict';

  // ── SETTINGS ───────────────────────────────────────────────────────────
  const SHOW_ON = ['2026-11-27'];                 // South African dates the ad is allowed to show (Black Friday 2026)
  const NAME    = 'Boipelo Mothibi';
  const PHONE_SHOW = '069 320 5184';
  const PHONE_TEL  = '+27693205184';
  const WHATSAPP   = '27693205184';
  const PRICE      = 'R350';

  // ── Is the ad allowed today? ───────────────────────────────────────────
  const todaySA = new Date(Date.now() + 2 * 3600000).toISOString().slice(0, 10);   // South Africa = UTC+2
  const preview = /[?&]ad=preview\b/.test(location.search);
  if (!preview && !SHOW_ON.includes(todaySA)) return;
  try { if (!preview && sessionStorage.getItem('bf_ad_seen') === todaySA) return; } catch (e) {}   // once per visit

  const msg = encodeURIComponent(`Hi ${NAME.split(' ')[0]}, I saw your Black Friday offer — websites from ${PRICE}. I'd like a website.`);

  const css = `
  #bf-ad{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(0,0,0,.82);
    -webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);opacity:0;transition:opacity .35s ease}
  #bf-ad.bf-in{opacity:1}
  #bf-ad .bf-card{position:relative;box-sizing:border-box;width:100%;max-width:440px;max-height:calc(100vh - 36px);overflow-y:auto;text-align:center;
    padding:42px 28px 28px;color:#e8e2d4;border-radius:18px;border:1px solid rgba(201,168,76,.7);
    background:radial-gradient(120% 70% at 50% 0%,rgba(201,168,76,.22),rgba(201,168,76,0) 60%),#0d0d0d;
    box-shadow:0 30px 80px rgba(0,0,0,.7),0 0 0 1px rgba(201,168,76,.12) inset;transform:translateY(14px) scale(.97);transition:transform .35s ease}
  #bf-ad.bf-in .bf-card{transform:none}
  #bf-ad .bf-x{position:absolute;top:10px;right:12px;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:#fff;font-size:18px;cursor:pointer}
  #bf-ad .bf-x:hover{background:rgba(255,255,255,.16)}
  #bf-ad .bf-tag{display:inline-block;margin-bottom:16px;padding:7px 16px;border-radius:999px;background:#c9a84c;color:#000;
    font:700 .72rem/1 'Jost',Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase}
  #bf-ad .bf-small{font:500 .78rem/1.4 'Jost',Arial,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#9b9484;margin-bottom:6px}
  #bf-ad .bf-big{font:700 clamp(2.3rem,9vw,3.1rem)/1.05 'Cormorant Garamond',Georgia,serif;color:#fff;margin:0}
  #bf-ad .bf-price{margin:4px 0 6px;font:700 clamp(4.2rem,20vw,5.6rem)/1 'Cormorant Garamond',Georgia,serif;color:#c9a84c;text-shadow:0 0 30px rgba(201,168,76,.35)}
  #bf-ad .bf-any{margin:0 0 18px;font:600 1rem/1.4 'Jost',Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#fff}
  #bf-ad .bf-text{margin:0 0 22px;font:400 .95rem/1.7 'Jost',Arial,sans-serif;color:#cfc8b8}
  #bf-ad .bf-text strong{color:#fff}
  #bf-ad .bf-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;margin:0 0 10px;padding:15px 18px;border-radius:10px;
    font:700 .85rem/1 'Jost',Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase;text-decoration:none;cursor:pointer}
  #bf-ad .bf-wa{background:#25d366;color:#000;border:0}
  #bf-ad .bf-call{background:transparent;color:#c9a84c;border:1px solid #c9a84c}
  #bf-ad .bf-no{display:block;margin:12px auto 0;background:none;border:0;color:#8d8678;font:400 .78rem 'Jost',Arial,sans-serif;text-decoration:underline;cursor:pointer}
  #bf-ad .bf-foot{margin:16px 0 0;font:400 .7rem/1.5 'Jost',Arial,sans-serif;color:#7e786b}
  @media (prefers-reduced-motion:reduce){#bf-ad,#bf-ad .bf-card{transition:none}}`;

  function show() {
    const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
    const el = document.createElement('div');
    el.id = 'bf-ad'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-labelledby', 'bf-title');
    el.innerHTML = `
      <div class="bf-card">
        <button class="bf-x" type="button" aria-label="Close">✕</button>
        <span class="bf-tag">Black Friday · 27 Nov 2026 only</span>
        <div class="bf-small">Websites starting at</div>
        <h2 class="bf-big" id="bf-title" style="font-size:1.15rem;font-weight:600;letter-spacing:.04em;margin:0;color:#e8e2d4">Black Friday Special</h2>
        <div class="bf-price">${PRICE}</div>
        <p class="bf-any">Any website</p>
        <p class="bf-text">Need a website for your business? I’m <strong>${NAME}</strong>, a web designer — and for Black Friday I’m building <strong>any website from ${PRICE}</strong>.</p>
        <a class="bf-btn bf-wa" href="https://wa.me/${WHATSAPP}?text=${msg}" target="_blank" rel="noopener noreferrer">💬 WhatsApp me</a>
        <a class="bf-btn bf-call" href="tel:${PHONE_TEL}">📞 Call ${PHONE_SHOW}</a>
        <button class="bf-no" type="button">No thanks</button>
        <p class="bf-foot">Black Friday offer — valid Friday 27 November 2026 only.</p>
      </div>`;
    document.body.appendChild(el);

    const prevOverflow = document.body.style.overflow; document.body.style.overflow = 'hidden';
    function close() {
      el.classList.remove('bf-in'); document.body.style.overflow = prevOverflow; document.removeEventListener('keydown', onKey);
      setTimeout(() => el.remove(), 350);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    el.querySelector('.bf-x').addEventListener('click', close);
    el.querySelector('.bf-no').addEventListener('click', close);
    el.addEventListener('click', e => { if (e.target === el) close(); });
    document.addEventListener('keydown', onKey);
    requestAnimationFrame(() => { el.classList.add('bf-in'); el.querySelector('.bf-wa').focus({ preventScroll: true }); });
    try { if (!preview) sessionStorage.setItem('bf_ad_seen', todaySA); } catch (e) {}
  }

  const go = () => setTimeout(show, 400);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
