const BASE = 'https://dummyjson.com';

export interface DJUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  username: string;
  image: string;
  role: string;
  age: number;
  company: { name: string; department: string };
  address: { city: string; country: string };
}

export interface DJProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface DJLoginResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  token: string;
}

// ── Auth ────────────────────────────────────────────────────────────────────
export async function loginUser(
  username: string,
  password: string
): Promise<DJLoginResponse> {
  const res = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });
  if (!res.ok) throw new Error('Invalid credentials');
  return res.json();
}

// ── Users ───────────────────────────────────────────────────────────────────
export async function fetchUsers(params?: {
  limit?: number;
  skip?: number;
  search?: string;
}) {
  const url = new URL(
    params?.search ? `${BASE}/users/search` : `${BASE}/users`
  );
  if (params?.search) url.searchParams.set('q', params.search);
  if (params?.limit) url.searchParams.set('limit', String(params.limit));
  if (params?.skip) url.searchParams.set('skip', String(params.skip));
  const res = await fetch(url.toString());
  return res.json() as Promise<{ users: DJUser[]; total: number }>;
}

export async function fetchUserById(id: number): Promise<DJUser> {
  const res = await fetch(`${BASE}/users/${id}`);
  return res.json();
}

// ── Products ─────────────────────────────────────────────────────────────────
export async function fetchProducts(params?: {
  limit?: number;
  skip?: number;
  search?: string;
  category?: string;
}) {
  let url: URL;
  if (params?.search) {
    url = new URL(`${BASE}/products/search`);
    url.searchParams.set('q', params.search);
  } else if (params?.category) {
    url = new URL(`${BASE}/products/category/${params.category}`);
  } else {
    url = new URL(`${BASE}/products`);
  }
  if (params?.limit) url.searchParams.set('limit', String(params.limit));
  if (params?.skip) url.searchParams.set('skip', String(params.skip));
  const res = await fetch(url.toString());
  return res.json() as Promise<{ products: DJProduct[]; total: number }>;
}

export async function fetchProductCategories(): Promise<string[]> {
  const res = await fetch(`${BASE}/products/categories`);
  const data = await res.json();
  // DummyJSON returns [{slug, name, url}] or string[] depending on version
  if (Array.isArray(data) && typeof data[0] === 'string') return data;
  return data.map((c: any) => c.slug ?? c);
}
