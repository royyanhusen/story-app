import StoryList from '../components/StoryList';

const Dashboard = {
  async init() {
    await this._initialData();
    this._initialListener();
  },

  async _initialData() {
    const fetchRecords = await fetch("/data/DATA.json");
    const responseRecords = await fetchRecords.json();
    this._stories = responseRecords.listStory;
    this._populateStories();
  },

  _initialListener() {
    // listener tambahan
  },

  _populateStories() {
    const storyListEl = document.querySelector("story-list");
    if (storyListEl) {
      storyListEl.stories = this._stories;
    }
  }
};

export default Dashboard;
