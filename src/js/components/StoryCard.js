import { html } from "lit";
import LitWithoutShadowDom from "./base/LitWithoutShadowDom";

class StoryCard extends LitWithoutShadowDom {
  static properties = {
    story: { type: Object },
  };

  constructor() {
    super();
    this.story = {};
  }

  render() {
    return html`
      <article class="story-card">
        <img
          src=${this.story.photoUrl || "https://via.placeholder.com/400x300"}
          alt=${this.story.name || "No Name"}
          class="story-image"
        />
        <div class="story-content">
          <h2 class="story-title">${this.story.name}</h2>
          <p class="story-description">${this.story.description}</p>
          <small class="story-date">
            ${new Date(this.story.createdAt).toLocaleDateString()}
          </small>
          <div class="mt-2">
            <a
              href="/transactions/edit.html?id=${this.story.id}"
              class="btn btn-sm btn-primary"
            >
              <i class="bi bi-pencil me-1"></i> Edit
            </a>
          </div>
        </div>
      </article>
    `;
  }
}

customElements.define("story-card", StoryCard);
