import {
  localhostUserToModel,
  type UserLocalhost,
} from "../mappers/localhost-user.mapper";
import type { User } from "../models/users";

export const getUserById = async (id: string | number): Promise<User> => {
  const url = new URL(`users/${id}`, import.meta.env.PUBLIC_BASE_URL);

  const resp = await fetch(url.href);
  const data = (await resp.json()) as UserLocalhost;

  const user = localhostUserToModel(data);
  console.log({ user });

  return user;
};
