type UserDataProps = {
  id?: string;
  isActive: boolean;
  balance: number;
  avatar?: string;
  firstName: string;
  lastName: string;
  gender?: string;
};

export class User {
  id?: string;
  isActive: boolean;
  balance: number;
  avatar?: string;
  firstName: string;
  lastName: string;
  gender?: string;

  constructor({
    id,
    isActive,
    balance,
    avatar,
    firstName,
    lastName,
    gender,
  }: UserDataProps) {
    this.id = id;
    this.isActive = isActive;
    this.balance = balance;
    this.avatar = avatar;
    this.firstName = firstName;
    this.lastName = lastName;
    this.gender = gender;
  }
}
