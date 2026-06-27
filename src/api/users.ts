import client from './client';
import type { RandomUsersResponse} from '../types/user';

export const getUsers = async (): Promise<RandomUsersResponse> => {
  const { data } = await client.get<RandomUsersResponse>('/api/?results=20');
  return data;
};