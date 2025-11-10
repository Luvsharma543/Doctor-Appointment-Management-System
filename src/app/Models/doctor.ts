import { User } from './user';

export interface Doctor {
  id?: number;
  userId: number;
  user?: User;
  fees: number;
  experience?: number;
  avgRating?: number;
  specialty?: string;
  qualification?: string;
}
