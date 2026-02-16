export function initForms(formElements, helpers) {
  const {
    profileTitle,
    profileDescription,
    cardList,
    createCard,
    modalEditProfile,
    modalAddCard,
    closePopup,
    cardTemplate,
    openImageModal,
    modalOpenImage,
    openPopup,
    toggleLike,
  } = helpers;

  function handleFormSubmitProfile(form) {
    const nameInput = form.querySelector(".popup__input_type_name");
    const descriptionInput = form.querySelector(
      ".popup__input_type_description",
    );

    profileTitle.textContent = nameInput.value;
    profileDescription.textContent = descriptionInput.value;
  }

  function handleFormAddCard(form) {
    const nameInput = form.querySelector(".popup__input_type_card-name");
    const linkInput = form.querySelector(".popup__input_type_url");

    const data = {
      name: nameInput.value,
      link: linkInput.value,
    };

    cardList.prepend(
      createCard(data, {
        cardTemplate,
        openImageModal,
        modalOpenImage,
        openPopup,
        toggleLike,
      }),
    );
  }

  const handleFormSubmit = (evt) => {
    evt.preventDefault();
    const form = evt.target;
    const formName = form.getAttribute("name");

    if (formName === "edit-profile") {
      handleFormSubmitProfile(form);
      closePopup(modalEditProfile);
    }

    if (formName === "new-place") {
      handleFormAddCard(form);
      form.reset();
      closePopup(modalAddCard);
    }
  };

  formElements.forEach((form) => {
    form.addEventListener("submit", handleFormSubmit);
  });
}





