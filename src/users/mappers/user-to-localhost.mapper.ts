import type { User } from "../models/users";

export const userModelToLocalhost = (user: User) => {
  const {
    avatar,
    balance,
    firstName,
    gender,
    id,
    isActive,
    lastName,
  } = user;

  return {
    avatar,
    balance,
    gender,
    id,
    isActive,
    first_name: firstName,
    last_name: lastName,
  };
};
