import apiClient from '../../../services/apiClient';
import type { Customer, CustomerRequest } from '../types/customer.types';

export const customerService = {
  async getAll(search?: string): Promise<Customer[]> {
    const response = await apiClient.get<Customer[]>('/customers', {
      params: search ? { search } : undefined
    });
    return response.data;
  },

  async create(request: CustomerRequest): Promise<Customer> {
    const response = await apiClient.post<Customer>('/customers', request);
    return response.data;
  },

  async update(id: number, request: CustomerRequest): Promise<Customer> {
    const response = await apiClient.put<Customer>(`/customers/${id}`, request);
    return response.data;
  },

  async updateStatus(id: number, isActive: boolean): Promise<void> {
    await apiClient.patch(`/customers/${id}/status`, { isActive });
  },

  async delete(id: number): Promise<void> {
    await apiClient.delete(`/customers/${id}`);
  }
};
