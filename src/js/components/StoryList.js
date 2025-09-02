import { html } from "lit";
import LitWithoutShadowDom from "./base/LitWithoutShadowDom";
import "./StoryCard";

class StoryList extends LitWithoutShadowDom {
  static properties = {
    stories: { type: Array },
  };

  constructor() {
    super();
    this.stories = [];
  }

  render() {
    return html`
      <section class="story-list">
        ${this.stories.map(
          (story) => html` <story-card .story=${story}></story-card> `
        )}
      </section>
    `;
  }
}

customElements.define("story-list", StoryList);
