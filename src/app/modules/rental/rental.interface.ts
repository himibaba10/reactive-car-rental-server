import { Types } from "mongoose";

export enum RentalStatus {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  CANCELLED = "cancelled",
  COMPLETED = "completed",
}

export interface IRental {
  _id?: Types.ObjectId;
  car: Types.ObjectId;
  user: Types.ObjectId;
  hour: number;
  pickup: {
    location: Types.ObjectId;
    scheduledAt: Date;
  };
  dropoff: {
    location: Types.ObjectId;
    scheduledAt: Date;
  };
  status: RentalStatus;
  payment: Types.ObjectId;
  notes: string;
  createdAt?: Date;
  updatedAt?: Date;
}
