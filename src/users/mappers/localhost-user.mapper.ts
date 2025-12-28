import { User } from "../models/users";

export type UserLocalhost = {
  id: string;
  isActive: boolean;
  balance: number;
  avatar: string;
  first_name: string;
  last_name: string;
  gender: string;
};

export const localhostUserToModel = (
  localhostUser: UserLocalhost,
): User => {
  const { avatar, balance, first_name, gender, id, isActive, last_name } =
    localhostUser;

  return new User({
    avatar,
    balance,
    firstName: first_name,
    gender,
    id,
    isActive,
    lastName: last_name,
  });
};
