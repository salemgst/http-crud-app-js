import { showModal } from "../render-modal/render-modal";
import "./render-add-button.css";

export const renderAddButton = (
  element: HTMLDivElement,
) => {
  const fabButton = document.createElement("button");
  fabButton.innerText = "+";
  fabButton.classList.add("fab-button");

  element.append(fabButton);

  // todo: implementar
  fabButton.addEventListener("click", (e) => {
    // if (!callback) return;
    // callback();

    showModal();
  });
};
