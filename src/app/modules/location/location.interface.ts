import { Types } from "mongoose";

interface DayHours {
  open: string | null;
  close: string | null;
}

interface Hours {
  mon: DayHours;
  tue: DayHours;
  wed: DayHours;
  thu: DayHours;
  fri: DayHours;
  sat: DayHours;
  sun: DayHours;
}

export interface ILocation {
  _id?: Types.ObjectId;
  name: string;
  address: Types.ObjectId;
  email: string;
  phone: string;
  hours: Hours;
  createdAt?: Date;
  updatedAt?: Date;
}
