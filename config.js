/**
 * ScamShield AI - Monetization & Site Configuration
 * 
 * Replace the placeholders below with your personal Google AdSense ID
 * and affiliate referral links to start generating income immediately.
 */

window.SITE_CONFIG = {
  siteName: "ScamShield Lab",
  siteUrl: "https://scamshieldlab.com",
  supportEmail: "security@scamshieldlab.com",

  // --- GOOGLE ADSENSE MONETIZATION SETTINGS ---
  adsense: {
    enabled: true, // Auto Ads active via publisher verification script
    publisherId: "ca-pub-7565560894775775", // Google AdSense Publisher ID
    autoAds: true
  },

  // --- CYBERSECURITY AFFILIATE MONETIZATION (HIGH PAYOUT COMMISSIONS) ---
  // Pure Educational Review Toggle: set to true immediately after AdSense flips to 'Ready'
  affiliatesEnabled: false,
  affiliates: {
    googleWorkspace: {
      name: "Google Workspace with Gemini",
      icon: "assets/images/google-workspace-icon.svg",
      tagline: "AI-powered enterprise defense blocking 99.9% of spoofed BEC emails & phishing. Exclusive 10% off first year.",
      promoCodes: {
        starter: "UCYHWLERFJVJUW4",
        standard: "46TGMAKXRRNDWE3",
        plus: "N4QCWWQE7HJF69H"
      },
      payoutEst: "$9 - $27 per user signup",
      url: "https://sharegoogleworkspace.advocate.impact.com/mzYP7Zg",
      badge: "Verified Partner",
      cta: "Explore Enterprise BEC Defense"
    },
    vpnPrivacy: {
      name: "NordVPN Threat Protection Pro",
      icon: "assets/images/nordvpn-icon.svg",
      tagline: "Block malicious scam domains & encrypt DNS queries automatically",
      payoutEst: "40% - 100% Commission",
      url: "https://go.nordvpn.net/aff_c?offer_id=15&aff_id=159036&url_id=902", // Verified Nord Partner Link (Affiliate ID: 159036)
      badge: "Verified Partner",
      cta: "Review DNS Threat Protection"
    },
    passwordManager: {
      name: "NordPass Premium & Passkey Vault",
      icon: "assets/images/nordpass-icon.svg",
      tagline: "Prevent Phishing & Credential Theft with Zero-Knowledge Passkeys",
      payoutEst: "30% - 100% Commission",
      url: "https://go.nordpass.io/aff_c?offer_id=488&aff_id=159036&url_id=9356", // Verified Nord Partner Link (Affiliate ID: 159036)
      badge: "Verified Partner",
      cta: "Protect Passwords & Passkeys"
    },
    googleTitan: {
      name: "Google Titan Security Key",
      icon: "🔑",
      tagline: "Hardware-bound FIDO2 cryptographic defense neutralizing remote credential phishing and session hijacking",
      payoutEst: "Google Store / Amazon Partner",
      url: "https://store.google.com/product/titan_security_key",
      badge: "Gold Standard 2FA",
      cta: "Explore Titan Security Keys"
    },
    identityTheft: {
      name: "Aura Identity Theft Protection",
      icon: "🛡️",
      tagline: "$1,000,000 Identity Theft Insurance & Dark Web Monitoring",
      payoutEst: "$50 - $80 per signup",
      url: "https://www.aura.com/",
      badge: "Top Pick 2026",
      cta: "Explore Aura Protection"
    },
    endpointSecurity: {
      name: "Malwarebytes Premium & Anti-Exploit",
      icon: "💻",
      tagline: "Real-time AI behavioral detection against ransomware & zero-days",
      payoutEst: "$25 - $45 per purchase",
      url: "https://www.malwarebytes.com/",
      badge: "Real-Time Shield",
      cta: "Explore Free Scanner"
    }
  }
};

/**
 * Universal Mobile Navigation & Accessibility Controller (WCAG 2.1 AA)
 * Operates across all pages with zero dependencies, touch-friendly targets,
 * outside-click dismissal, Escape key listener, and ARIA state management.
 */
function initMobileNavSystem() {
  const toggleBtn = document.getElementById("mobileNavToggle");
  const navLinks = document.getElementById("primaryNavLinks");
  const mainNav = document.querySelector(".main-nav");

  if (!toggleBtn || !navLinks) return;
  if (toggleBtn.dataset.navInitialized === "true") return;
  toggleBtn.dataset.navInitialized = "true";

  toggleBtn.setAttribute("aria-expanded", "false");
  toggleBtn.setAttribute("aria-controls", "primaryNavLinks");
  toggleBtn.setAttribute("aria-label", "Open Navigation Menu");

  function setNavOpen(open) {
    if (open) {
      navLinks.classList.add("open");
      if (mainNav) mainNav.classList.add("open");
      toggleBtn.setAttribute("aria-expanded", "true");
      toggleBtn.setAttribute("aria-label", "Close Navigation Menu");
      toggleBtn.innerHTML = "&#10005;"; // ✕ close icon
    } else {
      navLinks.classList.remove("open");
      if (mainNav) mainNav.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.setAttribute("aria-label", "Open Navigation Menu");
      toggleBtn.innerHTML = "&#9776;"; // ☰ hamburger icon
    }
  }

  toggleBtn.addEventListener("click", function(e) {
    e.stopPropagation();
    const isOpen = navLinks.classList.contains("open") || (mainNav && mainNav.classList.contains("open"));
    setNavOpen(!isOpen);
  });

  navLinks.querySelectorAll("a").forEach(function(link) {
    link.addEventListener("click", function() {
      setNavOpen(false);
    });
  });

  document.addEventListener("click", function(e) {
    if (!toggleBtn.contains(e.target) && !navLinks.contains(e.target)) {
      setNavOpen(false);
    }
  });

  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape" && (navLinks.classList.contains("open") || (mainNav && mainNav.classList.contains("open")))) {
      setNavOpen(false);
      toggleBtn.focus();
    }
  });

  window.addEventListener("resize", function() {
    if (window.innerWidth > 1080) {
      setNavOpen(false);
    }
  });
}

// Auto-initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMobileNavSystem);
} else {
  initMobileNavSystem();
}
