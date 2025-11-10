import { Doctor } from "./doctor";
import { Patient } from "./patient";

export interface Appointment {
  id?: number;
  date: string; // Date ko string format me rakhte hain jab API se data aata hai
  status?: string; // optional field
  detail: string;
  message?: string;
  userId: number;

  doctorId: number;
  doctor?: Doctor;
  reasonOfRejection?: string;
  fromTime?: Date;
  toTime?: Date;

  patientId?: number;
  patient?: Patient;
}