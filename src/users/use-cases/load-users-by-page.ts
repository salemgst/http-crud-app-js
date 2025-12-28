import {
  localhostUserToModel,
  type UserLocalhost,
} from "../mappers/localhost-user.mapper";
import type { User } from "../models/users";

export const loadUsersByPage = async (page: number = 1): Promise<User[]> => {
  const url = new URL("users", import.meta.env.PUBLIC_BASE_URL);
  url.searchParams.append("_page", page.toString());

  const resp = await fetch(url.toString());
  const { data } = (await resp.json()) as { data: UserLocalhost[] };

  const users = data.map((user) => localhostUserToModel(user));

  console.log(users);

  return users;
};
