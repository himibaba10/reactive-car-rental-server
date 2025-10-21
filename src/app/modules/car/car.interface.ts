import { Types } from "mongoose";

export enum FuelType {
  PETROL = "petrol",
  DIESEL = "diesel",
  HYBRID = "hybrid",
  EV = "ev",
}

export enum CarCondition {
  NEW = "new",
  LIKE_NEW = "like_new",
  AVERAGE = "average",
}

export enum CarStatus {
  AVAILABLE = "available",
  UNAVAILABLE = "unavailable",
}

export interface Color {
  name: string;
  code: string;
}

export interface ICar {
  _id?: Types.ObjectId;
  renter: Types.ObjectId;
  make: string;
  model: string;
  year: number;
  registrationNumber: string;
  location: Types.ObjectId;
  color: Color[];
  fuelType: FuelType;
  condition: CarCondition;
  seats: number;
  licensePlate: string;
  features: string[];
  images: string[];
  pricePerHour: number;
  status: CarStatus;
}
