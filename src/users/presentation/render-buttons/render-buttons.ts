import {
  getCurrentPage,
  loadNextPage,
  loadPreviousPage,
} from "../../store/users-store";
import { renderTable } from "../render-table/render-table";
import "./render-buttons.css";

export const renderButtons = (element: HTMLDivElement) => {
  const nextButton = document.createElement("button");
  nextButton.innerText = "Next >";

  const previousButton = document.createElement("button");
  previousButton.innerText = "< Prev ";

  const currenPageLabel = document.createElement("span");
  currenPageLabel.setAttribute("id", "current-page");
  currenPageLabel.innerText = getCurrentPage().toString();

  element.append(previousButton, currenPageLabel, nextButton);

  nextButton.addEventListener("click", async () => {
    await loadNextPage();
    currenPageLabel.innerHTML = getCurrentPage().toString();
    renderTable(element);
  });

  previousButton.addEventListener("click", async () => {
    await loadPreviousPage();
    currenPageLabel.innerHTML = getCurrentPage().toString();
    renderTable(element);
  });
};
