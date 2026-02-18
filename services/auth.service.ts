export async function loginUser(
  username: string,
  password: string
) {
  await new Promise((res) => setTimeout(res, 800));

  if (!username.trim() || !password.trim()) {
    throw new Error('Invalid username or password');
  }

  return {
    token: 'demo-token-' + Date.now(),
    user: {
      id: 1,
      username,
      email: `${username}@admin.local`,
      image: 'https://i.pravatar.cc/150',
    },
  };
}
