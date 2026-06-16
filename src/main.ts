import "./style.css";
import bannerUrl from "./assets/banner.png";
import logoUrl from "./assets/logo.png";
import { initTokenChecker } from "./tokenChecker";

const DONATION_WALLET = "ManGofryUWC5VWk7t4ATP32qJtGVBBNoVi2AQ9HyR9J";
const DEXSCREENER_DEFAULT_URL = "https://dexscreener.com/solana";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("App element not found");
}

setSiteFavicon(logoUrl);

app.innerHTML = `
  <main class="app-shell">
    <header class="site-hero" aria-label="CBS Token Checker">
      <img
        class="site-banner"
        src="${bannerUrl}"
        alt="CBS Token Checker"
        decoding="async"
      />
      <div class="community-message" aria-labelledby="community-message-heading">
        <div class="community-message-panel">
          <h2 class="community-message-title" id="community-message-heading">
            🧡 Built for the Solana Community
          </h2>
          <div class="community-message-copy">
            <p class="community-message-note">Free to use.</p>
            <p class="community-message-note">No platform fees.</p>
            <p class="community-message-note">Always do your own research.</p>
          </div>
        </div>
      </div>
      <p class="site-hero-subtitle">
        Check
        <img
          class="solana-logomark"
          src="/assets/solana-logomark.svg"
          alt=""
          width="16"
          height="12"
          loading="lazy"
        />
        Solana tokens before you trust them.
      </p>
    </header>

    <section class="page-section reveal" aria-labelledby="overview-heading">
      <div class="cbs-overview-card">
        <h2 class="cbs-overview-title" id="overview-heading">What can you check here?</h2>
        <p class="cbs-overview-text">
          Use the CBS Token Checker to review basic token information and risk signals before buying,
          holding or promoting a token.
        </p>
        <ul class="cbs-overview-list">
          <li>Check token supply</li>
          <li>Review holder concentration</li>
          <li>Detect missing or suspicious data</li>
          <li>View basic risk warnings</li>
          <li>Learn before interacting with a token</li>
        </ul>
      </div>
    </section>

    <section class="page-section card checker-card reveal" aria-labelledby="checker-heading">
      <h2 class="card-heading" id="checker-heading">Check a token</h2>
      <form class="checker-form" id="token-checker-form">
        <label class="checker-form__label" for="token-checker-input">Token Mint Address</label>
        <input
          class="checker-form__input"
          id="token-checker-input"
          type="text"
          name="mint"
          placeholder="Paste a Solana token mint address"
          autocomplete="off"
          spellcheck="false"
          required
        />
        <button class="primary-btn checker-form__submit" id="token-checker-submit" type="submit">
          Check Token
        </button>
      </form>
      <div class="checker-loading" id="token-checker-loading" hidden>
        <span class="checker-loading__spinner" aria-hidden="true"></span>
        <span>Checking on-chain and market data…</span>
      </div>
      <p class="checker-status" id="token-checker-status" role="status" aria-live="polite"></p>
      <p class="checker-disclaimer">
        This tool does not provide financial advice. Always do your own research.
      </p>
    </section>

    <section class="page-section reveal" aria-labelledby="dexscreener-heading">
      <div class="dexscreener-card">
        <div class="dexscreener-card__header">
          <img
            class="dexscreener-card__logo"
            src="/assets/dexscreener-logo.png"
            alt="DexScreener"
            width="32"
            height="32"
            loading="lazy"
          />
          <h2 class="dexscreener-card__title" id="dexscreener-heading">DexScreener</h2>
        </div>
        <p class="dexscreener-card__text">
          View charts, liquidity, volume and trading activity on DexScreener.
        </p>
        <a
          class="secondary-btn dexscreener-card__btn"
          id="dexscreener-open-btn"
          href="${DEXSCREENER_DEFAULT_URL}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open DexScreener
        </a>
      </div>
    </section>

    <section class="support-section reveal" aria-labelledby="support-heading">
      <div class="support-block">
        <h2 class="support-block__title" id="support-heading">Support CBS Ecosystem</h2>
        <p class="support-block__text">
          Optional donations help support development and infrastructure.
        </p>
        <code class="support-block__wallet mono">${DONATION_WALLET}</code>
        <button type="button" class="secondary-btn support-block__copy" id="support-copy-btn">
          Copy Address
        </button>
        <p class="support-block__confirm" id="support-copy-confirm" hidden aria-live="polite">
          Address copied.
        </p>
      </div>
    </section>

    <footer class="site-footer reveal">
      <nav class="site-footer__links" aria-label="CBS ecosystem links">
        <a
          class="site-footer__link"
          href="https://tools.cbs-coin.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          CBS Tools
        </a>
        <a
          class="site-footer__link"
          href="https://cbs-coin.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          CBS Coin
        </a>
        <a
          class="site-footer__link"
          href="https://github.com/smitskecbs"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </nav>

      <div class="site-footer__open">
        <p class="site-footer__open-title">Built in the Open</p>
        <p class="site-footer__open-text">
          CBS Tools is developed publicly and transparently.
          Source code, improvements and community contributions can be followed on GitHub.
        </p>
      </div>

      <p class="site-footer__badges">Open Source • Community Driven • Built on Solana</p>
      <p class="site-footer__tagline">Community-built tools for Solana builders.</p>
    </footer>
  </main>
`;

initTokenChecker();
setupDexScreenerLink();
setupSupportCopy();
setupScrollReveal();

function setupDexScreenerLink(): void {
  const button = document.getElementById("dexscreener-open-btn") as HTMLAnchorElement | null;
  const input = document.getElementById("token-checker-input") as HTMLInputElement | null;
  const status = document.getElementById("token-checker-status");

  if (!button) {
    return;
  }

  button.href = DEXSCREENER_DEFAULT_URL;

  if (!input || !status) {
    return;
  }

  const observer = new MutationObserver(() => {
    if (status.textContent !== "Analysis complete.") {
      return;
    }

    const mint = input.value.trim();

    if (!mint) {
      button.href = DEXSCREENER_DEFAULT_URL;
      return;
    }

    button.href = `https://dexscreener.com/solana/${encodeURIComponent(mint)}`;
  });

  observer.observe(status, {
    childList: true,
    characterData: true,
    subtree: true,
  });
}

function setSiteFavicon(url: string): void {
  let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');

  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }

  link.type = "image/png";
  link.href = url;
}

function setupSupportCopy(): void {
  const copyBtn = document.getElementById("support-copy-btn");
  const confirm = document.getElementById("support-copy-confirm");

  if (!copyBtn || !confirm) {
    return;
  }

  let confirmTimeout: number | undefined;

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(DONATION_WALLET);
      confirm.hidden = false;
      confirm.textContent = "Address copied.";
    } catch {
      confirm.hidden = false;
      confirm.textContent =
        "Copy failed. Select the wallet address above and copy manually.";
    }

    if (confirmTimeout !== undefined) {
      window.clearTimeout(confirmTimeout);
    }

    confirmTimeout = window.setTimeout(() => {
      confirm.hidden = true;
      confirm.textContent = "Address copied.";
    }, 2400);
  });
}

function setupScrollReveal(): void {
  const revealElements = document.querySelectorAll<HTMLElement>(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("visible"));
  }
}
