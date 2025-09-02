const Edit = {
  async init(storyData) {
    this._populateForm(storyData);
    this._initialListener();
  },

  _populateForm(storyData) {
    if (!storyData) return;

    const descInput = document.querySelector('#editStoryDescription');
    const photoPreview = document.querySelector('#photoPreview');
    const photoPreviewImg = document.querySelector('#photoPreviewImg');

    if (descInput) descInput.value = storyData.description || '';

    // Tampilkan foto lama
    if (storyData.photoUrl && photoPreview && photoPreviewImg) {
      photoPreviewImg.src = storyData.photoUrl;
      photoPreview.classList.remove('d-none');
    }
  },

  _initialListener() {
    const photoInput = document.querySelector('#editStoryPhoto');
    if (photoInput) {
      photoInput.addEventListener('change', () => this._updatePhotoPreview());
    }

    const editForm = document.querySelector('#editStoryForm');
    if (editForm) {
      editForm.addEventListener(
        'submit',
        (event) => {
          event.preventDefault();
          event.stopPropagation();

          editForm.classList.add('was-validated');
          this._sendUpdate();
        },
        false
      );
    }
  },

  _sendUpdate() {
    const formData = this._getFormData();

    if (this._validateFormData(formData)) {
      console.log('Updated Story Data:', formData);
    }
  },

  _getFormData() {
    const descInput = document.querySelector('#editStoryDescription');
    const photoInput = document.querySelector('#editStoryPhoto');

    return {
      description: descInput ? descInput.value.trim() : '',
      photo: photoInput && photoInput.files[0] ? photoInput.files[0] : null,
    };
  },

  _updatePhotoPreview() {
    const photoInput = document.querySelector('#editStoryPhoto');
    const photo = photoInput?.files[0];
    const photoPreview = document.querySelector('#photoPreview');
    const photoPreviewImg = document.querySelector('#photoPreviewImg');

    if (!photo || !photoPreview || !photoPreviewImg) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      photoPreviewImg.src = event.target.result;
      photoPreview.classList.remove('d-none');
    };
    reader.readAsDataURL(photo);
  },

  _validateFormData(formData) {
    return formData.description.trim() !== '';
  },
};

export default Edit;
