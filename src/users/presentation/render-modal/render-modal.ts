import modalHTML from "./render-modal.html?raw";
import "./render-modal.css";
import type { UserLike } from "../../mappers/types";
import type { User } from "../../models/users";
import { getUserById } from "../../use-cases/get-user-by-id";

let modal: HTMLDivElement | null;
let form: HTMLFormElement | null;
let loadedUserId: string | undefined;

export const showModal = async (id?: string | number) => {
  if (!modal) return;

  modal.classList.remove("hide-modal");

  if (!id) return;

  const user = await getUserById(id.toString());

  setFormValues(user);
};

const setFormValues = (user: User) => {
  const firstNameInput = form?.querySelector<HTMLInputElement>(
    '[name="firstName"]',
  );
  const lastNameInput = form?.querySelector<HTMLInputElement>(
    '[name="lastName"]',
  );
  const balanceInput = form?.querySelector<HTMLInputElement>(
    '[name="balance"]',
  );
  const isActiveInput = form?.querySelector<HTMLInputElement>(
    '[name="isActive"]',
  );
  if (!firstNameInput || !lastNameInput || !balanceInput || !isActiveInput) {
    throw "Error";
  }

  firstNameInput.value = user.firstName;
  lastNameInput.value = user.lastName;
  balanceInput.valueAsNumber = user.balance;
  isActiveInput.checked = user.isActive;

  loadedUserId = user.id;
};

export const hideModal = () => {
  if (!modal) return;
  modal.classList.add("hide-modal");

  // reset form when we hide the modal
  if (form) {
    form.reset();
  }
};

export const renderModal = (
  element: HTMLDivElement,
  callback: (
    userLike: UserLike,
  ) => Promise<void>,
) => {
  if (modal) return;

  modal = document.createElement("div");
  modal.innerHTML = modalHTML;
  modal.classList.add("modal-container", "hide-modal");

  modal.addEventListener("click", (e) => {
    const target = e.target as HTMLDivElement;

    if (target === modal) hideModal();
  });
  element.append(modal);

  form = document.querySelector("form");
  if (!form) throw new Error("Erorr get form");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const target = e.currentTarget as HTMLFormElement;
    const formData = new FormData(target);

    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const balance = Number(formData.get("balance"));
    const isActive = formData.get("isActive") as string === "on";

    await callback({
      firstName,
      lastName,
      balance,
      isActive,
      id: loadedUserId,
    });

    hideModal();
  });
};
