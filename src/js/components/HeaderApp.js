import { html } from "lit";
import LitWithoutShadowDom from "./base/LitWithoutShadowDom";

class HeaderApp extends LitWithoutShadowDom {
  static properties = {
    brandName: { type: String, reflect: true, attribute: "brand-name" },
    tagline: { type: String, reflect: true, attribute: "tagline" },
  };

  constructor() {
    super();
    this.brandName = "StoryApp";
    this.tagline = "Bagikan ceritamu";
  }

  firstUpdated() {
    const toggler = this.querySelector(".navbar-toggler");
    const collapseEl = this.querySelector("#navbarMobile");

    if (toggler && collapseEl) {
      toggler.addEventListener("click", () => {
        collapseEl.classList.toggle("show");
      });
    }
  }

  render() {
    return html`
      <header class="main-header-top">
        <div class="header-container d-flex justify-content-between align-items-center">
          <div class="d-flex align-items-center gap-2">
            <img src="/favicon.png" class="logo-img" />
            <div class="brand-wrapper">
              <h1 class="brand mb-0">${this.brandName}</h1>
              <p class="tagline mb-0">${this.tagline}</p>
            </div>
          </div>

          <!-- Toggle mobile -->
          <button class="navbar-toggler d-lg-none" type="button">
            <span class="navbar-toggler-icon"></span>
          </button>

          <!-- Navbar desktop -->
          <nav class="navbar-desktop d-none d-lg-flex">
            <ul class="navbar-nav ms-auto">
              <li class="nav-item">
                <a class="nav-link active" href="#">Dashboard</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="/transactions/profile.html">Profile</a>
              </li>
            </ul>
          </nav>
        </div>

        <!-- Navbar collapse mobile -->
        <nav class="collapse navbar-collapse bg-primary d-lg-none" id="navbarMobile">
          <ul class="navbar-nav text-center">
            <li class="nav-item">
              <a class="nav-link active text-light" href="/">Dashboard</a>
            </li>
            <li class="nav-item">
              <a class="nav-link text-light" href="/transactions/profile.html">Profile</a>
            </li>
          </ul>
        </nav>
      </header>
    `;
  }
}

customElements.define("header-app", HeaderApp);
