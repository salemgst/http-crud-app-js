import {
  localhostUserToModel,
  type UserLocalhost,
} from "../mappers/localhost-user.mapper";
import type { UserLike } from "../mappers/types";
import { userModelToLocalhost } from "../mappers/user-to-localhost.mapper";
import { User } from "../models/users";

export const saveUser = async (
  userLike: UserLike,
): Promise<User> => {
  const user = new User(userLike);

  if (!user.firstName || !user.lastName) {
    throw "first & last name  are required";
  }

  const userToSave = userModelToLocalhost(user);

  let userUpdated: UserLocalhost;
  if (user?.id) {
    userUpdated = await updateUser(userToSave);
  } else {
    userUpdated = await createUser(userToSave);
  }

  return localhostUserToModel(userUpdated);
};

async function createUser(user: Partial<User>) {
  const url = new URL("/users", import.meta.env.PUBLIC_BASE_URL);

  const resp = await fetch(url.href, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });
  const newUser = await resp.json();

  return newUser;
}

async function updateUser(user: Partial<User>) {
  const url = new URL(`/users/${user.id}`, import.meta.env.PUBLIC_BASE_URL);

  const resp = await fetch(url.href, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });
  const newUser = await resp.json();

  return newUser;
}
