import type { User } from "../../models/users";
import { getCurrentPage, getUsers, reloadPage } from "../../store/users-store";
import { deleteUserById } from "../../use-cases/delete-user-by-id";
import { showModal } from "../render-modal/render-modal";
import "./render-table.css";

let table: HTMLTableElement | null;

const createTable = () => {
  const table = document.createElement("table");
  const tableHeaders = document.createElement("thead");
  tableHeaders.innerHTML = `
    <tr>
        <th>#ID</th>
        <th>Balance</th>
        <th>First Name</th>
        <th>Last Name</th>
        <th>Active</th>
        <th>Actions</th>
    </tr>
  `;

  const tableBody = document.createElement("tbody");
  table.append(tableHeaders, tableBody);

  return table;
};

const tableSelectListener = (e: PointerEvent) => {
  const target = e.target as HTMLTableElement;
  if (!(target instanceof HTMLAnchorElement)) return;

  const id = target.dataset.id?.toString();
  if (!id) throw "Error con id";

  const url = new URL(target.href);
  if (url.hash === "#/select-user") {
    showModal(id);
    return;
  }
};

const tableDeleteListener = async (
  e: PointerEvent,
  element: HTMLDivElement,
) => {
  const target = e.target as HTMLTableElement;
  if (!(target instanceof HTMLAnchorElement)) return;

  const id = target.dataset.id?.toString();
  if (!id) throw "Error con id";

  const url = new URL(target.href);
  if (url.hash === "#/delete-user") {
    try {
      await deleteUserById(id);
      await reloadPage();

      document.querySelector<HTMLDivElement>("#current-page")!.innerText =
        getCurrentPage().toString();

      renderTable(element);
    } catch (error) {
      console.log(error);
      alert("No se pudo eliminar");
    }
  }
};

export const renderTable = (element: HTMLDivElement) => {
  const users: User[] = getUsers();

  if (!table) {
    table = createTable();
    element.append(table);

    // Listeners to select and delete
    table.addEventListener("click", tableSelectListener);
    table.addEventListener("click", (e) => tableDeleteListener(e, element));
  }

  let tableHTML = "";
  users.forEach((user) => {
    tableHTML += `    
      <tr>
        <td>${user.id}</td>
        <td>${user.balance}</td>
        <td>${user.firstName}</td>
        <td>${user.lastName}</td>
        <td>${user.isActive}</td>
        <td>
          <a href="#/select-user" data-id="${user.id}">Select</a> |
          <a href="#/delete-user" data-id="${user.id}">Delete</a>
        </td>
      </tr>
    `;
  });

  const tbody = table.querySelector("tbody");
  if (!tbody) return;

  tbody.innerHTML = tableHTML;
};
