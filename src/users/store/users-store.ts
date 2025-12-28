import type { UserLike } from "../mappers/types";
import type { User } from "../models/users";
import { loadUsersByPage } from "../use-cases/load-users-by-page";

type State = {
  currentPage: number;
  users: User[];
};

const state: State = {
  currentPage: 0,
  users: [],
};

export const loadNextPage = async () => {
  const users = await loadUsersByPage(state.currentPage + 1);
  if (users.length === 0) return;

  state.currentPage += 1;
  state.users = users;

  return users;
};

export const loadPreviousPage = async () => {
  const users = await loadUsersByPage(state.currentPage - 1);
  if (users.length === 0) return;

  state.currentPage -= 1;
  state.users = users;

  return users;
};

//todo: implementar
export const onUserChanged = (updatedUser: UserLike) => {
  let wasFound = false;

  state.users = state.users.map((user) => {
    if (user.id === updatedUser.id) {
      wasFound = true;
      return updatedUser;
    }
    return user;
  });

  if (state.users.length < 10 && !wasFound) {
    state.users.push(updatedUser);
  }
};

export const reloadPage = async () => {
  const users = await loadUsersByPage(state.currentPage);
  if (users.length === 0) {
    await loadPreviousPage();
    return;
  }
  state.users = users;
};

export const getUsers = (): User[] => structuredClone(state.users);
export const getCurrentPage = (): number => state.currentPage;
