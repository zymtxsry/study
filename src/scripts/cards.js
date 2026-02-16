export const initialCards = [
  {
    name: "Архыз",
    link: "https://pictures.s3.yandex.net/frontend-developer/cards-compressed/arkhyz.jpg",
  },
  {
    name: "Челябинская область",
    link: "https://pictures.s3.yandex.net/frontend-developer/cards-compressed/chelyabinsk-oblast.jpg",
  },
  {
    name: "Иваново",
    link: "https://pictures.s3.yandex.net/frontend-developer/cards-compressed/ivanovo.jpg",
  },
  {
    name: "Камчатка",
    link: "https://pictures.s3.yandex.net/frontend-developer/cards-compressed/kamchatka.jpg",
  },
  {
    name: "Холмогорский район",
    link: "https://pictures.s3.yandex.net/frontend-developer/cards-compressed/kholmogorsky-rayon.jpg",
  },
  {
    name: "Байкал",
    link: "https://pictures.s3.yandex.net/frontend-developer/cards-compressed/baikal.jpg",
  },
];

export function createCard(data, helpers) {
  const { cardTemplate, openImageModal, modalOpenImage, openPopup, toggleLike } = helpers;
  
  const cardClone = cardTemplate.content.cloneNode(true);
  const card = cardClone.querySelector(".card");

  const cardImg = card.querySelector(".card__image");
  const cardTitle = card.querySelector(".card__title");
  const cardDeleteBtn = card.querySelector(".card__delete-button");
  const cardLikeBtn = card.querySelector(".card__like-button");

  cardImg.src = data.link;
  cardImg.alt = data.name;
  cardTitle.textContent = data.name;

  cardDeleteBtn.addEventListener("click", () => {
    card.remove();
  });

  cardImg.addEventListener("click", () => {
    openImageModal(cardTitle, cardImg);
    openPopup(modalOpenImage);
  });

  toggleLike(cardLikeBtn);

  return card;
}

export function renderCards(data, cardList, helpers) {
  data.forEach((item) => {
    cardList.prepend(createCard(item, helpers));
  });
}

export function toggleLike(btn) {
  btn.addEventListener("click", () => {
    btn.classList.toggle("card__like-button_is-active");
  });
}