import { User } from './user';
import { Address } from './address';

export interface Patient {
  id?: number;
  userId: number;
  user?: User;
  age?: number;
  gender?: string;
  email: string;
  phoneNo: string;
  addressId: number;
  address?: Address;
}
