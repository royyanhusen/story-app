const Add = {
  async init() {
    this._initialListener();
  },

  _initialListener() {
    const photoInput = document.querySelector('#storyPhoto');
    if (photoInput) {
      photoInput.addEventListener('change', () => {
        this._updatePhotoPreview();
      });
    }

    const addForm = document.querySelector('#addStoryForm');
    if (addForm) {
      addForm.addEventListener(
        'submit',
        (event) => {
          event.preventDefault();
          event.stopPropagation();

          addForm.classList.add('was-validated');

          const formData = this._getFormData();
          if (this._validateFormData(formData)) {
            console.log('Form Data Submitted:', formData);
            // window.location.href = '/'; // optional redirect ke dashboard
          }
        },
        false
      );
    }
  },

  _getFormData() {
    const descriptionInput = document.querySelector('#storyDescription');
    const photoInput = document.querySelector('#storyPhoto');

    return {
      description: descriptionInput ? descriptionInput.value.trim() : '',
      photo: photoInput && photoInput.files.length > 0 ? photoInput.files[0] : null,
    };
  },

  _updatePhotoPreview() {
    const photoInput = document.querySelector('#storyPhoto');
    const previewContainer = document.querySelector('#photoPreview');
    const previewImg = document.querySelector('#photoPreviewImg');

    if (!photoInput || !previewContainer || !previewImg) return;

    const file = photoInput.files[0];
    if (!file) {
      previewContainer.style.display = 'none';
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      previewImg.src = e.target.result;
      previewContainer.style.display = 'block';
    };
    reader.readAsDataURL(file);
  },

  _validateFormData(formData) {
    return formData.description !== '' && formData.photo !== null;
  },
};

export default Add;
