import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "./api";
import { auth } from "./auth";

export default function LoginPage() {
  const nav = useNavigate();
  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    
    try {
      const res = await login(username, password, 30);
      console.log("Login successful:", res);
      auth.set(res.accessToken);
      nav("/home");
    } catch (err: any) {
      setError(err?.message ?? "Login failed");
    }
  }

  return (
    <>
    <div style={{ padding: 24, maxWidth: 420 }}>
      <h1>Login</h1>

      <form onSubmit={onSubmit}>
        <label>Username</label>
        <input
          data-testid="login-username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label style={{ display: "block", marginTop: 12 }}>Password</label>
        <input
          data-testid="login-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <div data-testid="login-error" style={{ marginTop: 12 }}>
            {error}
          </div>
        )}

        <button data-testid="login-submit" style={{ marginTop: 16 }}>
          Sign in
        </button>
      </form>
    </div>
    </>
  );
}