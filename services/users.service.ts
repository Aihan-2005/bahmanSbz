export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}

export async function getUsers(page = 1, limit = 10): Promise<UsersResponse> {
  const skip = (page - 1) * limit;
  const res = await fetch(`https://dummyjson.com/users?limit=${limit}&skip=${skip}`);

  if (!res.ok) {
    throw new Error('Failed to fetch users');
  }

  return res.json();
}
