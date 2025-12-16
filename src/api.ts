export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  id: number;
  username: string;
  email: string;
};

export async function login(username: string, password: string, expiresInMins = 30) {
  const res = await fetch("https://dummyjson.com/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, expiresInMins }),
    // browser'da cookie istersen: credentials: "include"
    // ama token zaten response'ta geliyor, şart değil
  });

  const body = await res.json();
  if (!res.ok) throw new Error(body?.message || "Login failed");
  return body as LoginResponse;
}

export async function me(token: string) {
  const res = await fetch("https://dummyjson.com/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
  });

  const body = await res.json();
  if (!res.ok) throw new Error(body?.message || "Unauthorized");
  return body as { id: number; username: string; email: string };
}