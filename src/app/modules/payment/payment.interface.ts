import { Types } from "mongoose";

export enum PaymentMethod {
  SSLCOMMERZ = "sslcommerz",
  CASH_ON_DELIVERY = "cash_on_delivery",
}

export enum PaymentStatus {
  PENDING = "pending",
  COMPLETED = "completed",
  FAILED = "failed",
  CANCELLED = "cancelled",
}

export interface IPayment {
  _id?: Types.ObjectId;
  rental: Types.ObjectId;
  user: Types.ObjectId;
  method: PaymentMethod;
  status: PaymentStatus;
  paymentProviderData: any;
  createdAt?: Date;
  updatedAt?: Date;
}
