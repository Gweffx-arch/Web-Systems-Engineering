import { http } from '@/shared/api';
import type { Readable, Creatable, Editable, Deletable, PaginatedResponse } from '@/shared/api';
import type { User, CreateUserDto, UpdateUserDto } from '../model/types';

interface DummyUsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

export class UserService
  implements
    Readable<User>,
    Creatable<User, CreateUserDto>,
    Editable<User, UpdateUserDto>,
    Deletable
{
  async getAll(params: { limit: number; skip: number }): Promise<PaginatedResponse<User>> {
    const res = await http<DummyUsersResponse>(`/users?limit=${params.limit}&skip=${params.skip}`);
    return { items: res.users, total: res.total };
  }

  async search(query: string, params: { limit: number; skip: number }): Promise<PaginatedResponse<User>> {
    const res = await http<DummyUsersResponse>(
      `/users/search?q=${encodeURIComponent(query)}&limit=${params.limit}&skip=${params.skip}`
    );
    return { items: res.users, total: res.total };
  }

  async getById(id: number): Promise<User> {
    return http<User>(`/users/${id}`);
  }

  async create(dto: CreateUserDto): Promise<User> {
    return http<User>('/users/add', {
      method: 'POST',
      body: JSON.stringify(dto),
    });
  }

  async update(id: number, dto: UpdateUserDto): Promise<User> {
    return http<User>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(dto),
    });
  }

  async delete(id: number): Promise<void> {
    await http(`/users/${id}`, { method: 'DELETE' });
  }
}
