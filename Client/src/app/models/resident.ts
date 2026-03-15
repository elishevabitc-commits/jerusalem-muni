import { Payment } from './payment';

export interface Resident {
  id: number;
  name: string;
  payments: Payment[];
}
