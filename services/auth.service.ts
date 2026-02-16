// export async function loginUser(username: string, password: string) {
//   const res = await fetch('https://dummyjson.com/auth/login', {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify({
//       username,
//       password,
//     }),
//   });

//   if (!res.ok) {
//     throw new Error('Invalid credentials');
//   }

//   return res.json();
// }


type FakeUser = {
  id: number;
  username: string;
  email: string;
};

export async function loginUser(
  username: string,
  password: string
): Promise<{ user: FakeUser; token: string }> {
  await new Promise((res) => setTimeout(res, 500));

  return {
    user: {
      id: 1,
      username,
      email: `${username}@example.com`,
    },
    token: 'fake-jwt-token',
  };
}
