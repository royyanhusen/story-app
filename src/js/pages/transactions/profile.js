const ProfileComponent = {
  async init() {
    this._renderProfile();
    this._initialListener();
  },

  _renderProfile() {
    const container = document.querySelector("#profileContainer");
    if (!container) return;

    container.innerHTML = `
      <div class="profile-card row g-3">
        <div class="col-md-4 text-center">
          <img src="../avatar/avatar.jpg" alt="Royan" class="profile-avatar mb-3" />
        </div>
        <div class="col-md-8 profile-info">
          <h1 class="profile-name">Royan Husen Fatih</h1>
          <p class="profile-email">royan@example.com</p>
          <p class="profile-bio">Frontend Developer & Enthusiast</p>
          <div class="profile-actions mt-3">
            <button-link to="#" content="Logout" icon="bi bi-box-arrow-right me-1"" classes="btn danger-btn">
            <button-link to="#" content="Edit Profile" icon="bi bi-pencil me-1" classes="btn primary-btn">
          </div>
        </div>
      </div>
    `;
  },

  _initialListener() {
    const editBtn = document.querySelector("#editProfileBtn");
    if (editBtn) {
      editBtn.addEventListener("click", () => {
        console.log("Edit Profile clicked");
      });
    }

    const logoutBtn = document.querySelector("#logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        console.log("Logout clicked");
      });
    }
  },
};

export default ProfileComponent;
