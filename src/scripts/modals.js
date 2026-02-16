function openPopup(popup) {
  popup.classList.add("popup_is-animated");
  document.addEventListener("keydown", handleEscapeModal);
  setTimeout(() => {
    popup.classList.add("popup_is-opened");
  }, 10);
}

function closePopup(popup) {
  popup.classList.remove("popup_is-opened");
  document.removeEventListener("keydown", handleEscapeModal);
  popup.addEventListener(
    "transitionend",
    () => {
      if (!popup.classList.contains("popup_is-opened")) {
        popup.classList.remove("popup_is-animated");
      }
    },
    { once: true }
  );
}

function handleEscapeModal(evt) {
  if (evt.key === "Escape") {
    const openedPopup = document.querySelector(".popup_is-opened");
    if (openedPopup) {
      closePopup(openedPopup);
    }
  }
}

function handleOverlayClick(evt) {
  if (evt.target.classList.contains("popup_is-opened")) {
    closePopup(evt.target);
  }
}

export {
  closePopup,
  openPopup,
  handleEscapeModal,
  handleOverlayClick,
};