import { renderAddButton } from "./presentation/render-add-button/render-add-button";
import { renderButtons } from "./presentation/render-buttons/render-buttons";
import { renderModal } from "./presentation/render-modal/render-modal";
import { renderTable } from "./presentation/render-table/render-table";
import { loadNextPage, onUserChanged } from "./store/users-store";
import { saveUser } from "./use-cases/save-user";

export const UsersApp = async (element: HTMLDivElement) => {
  element.innerHTML = "Loading...";
  await loadNextPage();
  element.innerHTML = "";

  renderTable(element);
  renderButtons(element);
  renderAddButton(element);
  renderModal(element, async (userLike) => {
    const user = await saveUser(userLike);

    console.log(user);
    onUserChanged(user);

    renderTable(element);
  });
};
