import { Types } from "mongoose";
import { IAddress } from "../../interfaces/IAddress";
import { IGender } from "../../interfaces";
import { IDriverLicense } from "../../interfaces/IDriverLicense";

export enum UserStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  BLOCKED = "blocked",
}

export enum Role {
  ADMIN = "admin",
  USER = "user",
  RENTER = "renter",
}

export interface IUser {
  _id?: Types.ObjectId;
  fullName: string;
  username: string;
  email: string;
  phone: string;
  address: IAddress;
  password: string;
  gender: IGender;
  avatar: string;
  driverLicense: IDriverLicense;
  isVerified: boolean;
  status: UserStatus;
  role: Role;
  createdAt?: Date;
  updatedAt?: Date;
}
