/* ============================================================
   ANJIMA & MATHEW — PERSONAL INVITATION SETTINGS
   ------------------------------------------------------------
   Replace the demo invitation codes below before sharing links.
   Use a different random code for each guest or household.

   events: ["engagement"]              engagement only
   events: ["wedding"]                 wedding only
   events: ["engagement", "wedding"]  both celebrations
   ============================================================ */
const invitations = {
  "ENGAGEMENT": { guest: "", events: ["engagement"] },
  "WEDDING": { guest: "", events: ["wedding"] },
  "INVITATION": { guest: "", events: ["engagement", "wedding"] }
};

const eventCopy = {
  engagement: "You are warmly invited to celebrate our engagement.",
  wedding: "You are warmly invited to celebrate our wedding.",
  both: "You are warmly invited to celebrate both special occasions with us."
};

function applyInvitation() {
  const params = new URLSearchParams(window.location.search);
  const code = params.get("invite");
  const invitation = code ? invitations[code.toUpperCase()] : null;
  const isPreview = !code;

  // No invite code means the couple's preview shows both events.
  // An invalid code shows a clear message instead of accidentally showing both events.
  if (code && !invitation) {
    document.body.innerHTML = `
      <main class="invalid-invitation">
        <p class="eyebrow">ANJIMA &amp; MATHEW</p>
        <h1>Invitation link not found</h1>
        <p>Please check the link sent to you or contact the person who shared it.</p>
      </main>`;
    return;
  }

  if (!invitation) return;

  const allowedEvents = invitation.events;
  document.querySelectorAll("[data-event-section]").forEach((section) => {
    section.hidden = !allowedEvents.includes(section.dataset.eventSection);
  });
  document.querySelectorAll("[data-event-link]").forEach((link) => {
    link.hidden = !allowedEvents.includes(link.dataset.eventLink);
  });
  document.querySelectorAll("[data-nav-event]").forEach((link) => {
    link.hidden = !allowedEvents.includes(link.dataset.navEvent);
  });

  const selector = document.getElementById("eventSelector");
  if (selector && allowedEvents.length === 1) selector.classList.add("single-event");

  const note = document.getElementById("invitationNote");
  if (note) {
    note.textContent = isPreview
      ? "Preview mode — both celebrations are visible."
      : eventCopy[allowedEvents.length === 2 ? "both" : allowedEvents[0]];
  }

  const greeting = document.getElementById("guestGreeting");
  if (greeting && invitation.guest) {
    greeting.textContent = `A special invitation for ${invitation.guest}`;
    greeting.hidden = false;
  }

  const heroDates = document.getElementById("heroDates");
  if (heroDates && allowedEvents.length === 1) {
    heroDates.innerHTML = allowedEvents[0] === "engagement"
      ? "28 DECEMBER 2026"
      : "07 JANUARY 2027";
  }

  const welcome = document.querySelector(".welcome-copy");
  if (welcome && !isPreview) {
    welcome.textContent = eventCopy[allowedEvents.length === 2 ? "both" : allowedEvents[0]];
  }
}
applyInvitation();

// Match the mobile browser chrome to the peach theme.
let themeMeta = document.querySelector('meta[name="theme-color"]');
if (!themeMeta) {
  themeMeta = document.createElement("meta");
  themeMeta.name = "theme-color";
  document.head.appendChild(themeMeta);
}
themeMeta.content = "#F5E3D7";

// Opening film: reveal the website when the clip ends or the visitor skips.
const intro = document.getElementById("filmIntro");
const introVideo = document.getElementById("introVideo");
const site = document.querySelector(".site");
const skipButton = document.getElementById("skipIntro");
let introComplete = false;

function enterInvitation() {
  if (introComplete || !intro || !site) return;
  introComplete = true;
  introVideo?.pause();
  site.classList.add("is-visible");
  site.setAttribute("aria-hidden", "false");
  intro.classList.add("is-leaving");
  window.setTimeout(() => { intro.hidden = true; }, 1300);
}

introVideo?.addEventListener("ended", enterInvitation);
introVideo?.addEventListener("error", enterInvitation);
skipButton?.addEventListener("click", () => {
  introVideo?.pause();
  enterInvitation();
});
// Some mobile browsers block autoplay. Keep the skip button available.
introVideo?.play?.().catch(() => {});

// Reveal sections as they enter the viewport.
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.13, rootMargin: "0px 0px -35px 0px" });
revealElements.forEach((element) => revealObserver.observe(element));

// Live countdowns. The event dates are in India Standard Time (UTC+05:30).
function updateCountdown(timer) {
  const target = new Date(timer.dataset.countdown).getTime();
  const now = Date.now();
  const remaining = Math.max(0, target - now);
  const values = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining % 86400000) / 3600000),
    minutes: Math.floor((remaining % 3600000) / 60000),
    seconds: Math.floor((remaining % 60000) / 1000)
  };

  Object.entries(values).forEach(([unit, value]) => {
    const output = timer.querySelector(`[data-${unit}]`);
    if (!output) return;
    const nextValue = String(value).padStart(2, "0");
    if (output.textContent !== nextValue) {
      output.textContent = nextValue;
      output.classList.remove("tick");
      void output.offsetWidth;
      output.classList.add("tick");
    }
  });

  if (target <= now) {
    const label = timer.closest(".countdown-panel")?.querySelector(".countdown-label");
    if (label) label.textContent = "THE CELEBRATION DAY IS HERE";
  }
}
// Background wedding music
document.addEventListener("DOMContentLoaded", () => {
    const music = document.getElementById("backgroundMusic");
    const musicToggle = document.getElementById("musicToggle");

    if (!music || !musicToggle) return;

    music.volume = 0.35;

    function playMusic() {
        music.play().catch(() => {});
    }

    function startMusic(event) {
        if (musicToggle.contains(event.target)) return;

        playMusic();
    }

    // Fallback if browser blocks autoplay
    document.addEventListener("click", startMusic);

    // Pause or resume music
    musicToggle.addEventListener("click", () => {
        document.removeEventListener("click", startMusic);

        if (music.paused) {
            playMusic();
        } else {
            music.pause();
        }
    });

    music.addEventListener("play", () => {
        document.removeEventListener("click", startMusic);
        musicToggle.textContent = "♫";
        musicToggle.classList.add("playing");
        musicToggle.setAttribute("aria-label", "Pause music");
    });

    music.addEventListener("pause", () => {
        musicToggle.textContent = "♪";
        musicToggle.classList.remove("playing");
        musicToggle.setAttribute("aria-label", "Play music");
    });

    // Automatically start music when website loads
    playMusic();
});
document.querySelectorAll("[data-countdown]").forEach((timer) => {
  updateCountdown(timer);
  window.setInterval(() => updateCountdown(timer), 1000);
});
