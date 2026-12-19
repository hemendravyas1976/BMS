export interface Customer {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  companyName?: string | null;
  address?: string | null;
  isActive: boolean;
  createdAtUtc: string;
  updatedAtUtc?: string | null;
}

export interface CustomerRequest {
  name: string;
  email: string;
  phone: string;
  companyName: string;
  address: string;
  isActive: boolean;
}
