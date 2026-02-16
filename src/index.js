import "./index.css";
import {
  initialCards,
  renderCards,
  createCard,
  toggleLike,
} from "./scripts/cards.js";
import {
  closePopup,
  openPopup,
  handleEscapeModal,
  handleOverlayClick,
} from "./scripts/modals.js";
import { initForms } from "./scripts/formSubmit.js";

// =======================
// DOM ELEMENTS
// =======================
const cardTemplate = document.querySelector("#card-template");
const cardList = document.querySelector(".places__list");

const profileEditBtn = document.querySelector(".profile__edit-button");
const addNewCardBtn = document.querySelector(".profile__add-button");
const modalBtnsClose = document.querySelectorAll(".popup__close");

const modalList = document.querySelectorAll(".popup");
const modalEditProfile = document.querySelector(".popup_type_edit");
const modalAddCard = document.querySelector(".popup_type_new-card");
const modalOpenImage = document.querySelector(".popup_type_image");

const modalImageTitle = modalOpenImage.querySelector(".popup__caption");
const modalImageLink = modalOpenImage.querySelector(".popup__image");

const formElements = document.querySelectorAll(".popup__form");
const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");


// =======================
// IMAGE MODAL
// =======================
function openImageModal(title, image) {
  modalImageTitle.textContent = title.textContent;
  modalImageLink.src = image.src;
  modalImageLink.alt = title.textContent;
}

// =======================
// EVENT LISTENERS
// =======================
profileEditBtn.addEventListener("click", () => {
  const nameInput = modalEditProfile.querySelector(".popup__input_type_name");
  const descriptionInput = modalEditProfile.querySelector(
    ".popup__input_type_description",
  );

  nameInput.value = profileTitle.textContent;
  descriptionInput.value = profileDescription.textContent;

  openPopup(modalEditProfile);
});

addNewCardBtn.addEventListener("click", () => {
  openPopup(modalAddCard);
});

modalBtnsClose.forEach((btn) => {
  btn.addEventListener("click", (evt) => {
    const popup = evt.target.closest(".popup");
    if (popup) {
      closePopup(popup);
    }
  });
});

modalList.forEach((modal) => {
  modal.addEventListener("click", handleOverlayClick);
});

// =======================
// INITIALIZATION
// =======================
// Инициализация карточек
renderCards(initialCards, cardList, {
  cardTemplate,
  openImageModal,
  modalOpenImage,
  openPopup,
  toggleLike,
});

// Инициализация форм
initForms(formElements, {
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
});
