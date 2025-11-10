import { Patient } from './patient';
import { Doctor } from './doctor';

export interface Feedback {
  id?: number;
  patientId?: number;
  doctorId: number;
  userId: number;
  patient?: Patient;
  comment?: string;
  rating?: number; // 1 to 5
}
