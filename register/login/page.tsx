
"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      window.location.href = "/dashboard";
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Login failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 450, margin: "60px auto", padding: 24 }}>
      <h1 style={{ color: "#159447", fontSize: 32 }}>Welcome Back</h1>
      <p>Log in to your SUNNET account.</p>

      <form onSubmit={handleLogin}>
        <label>Email address</label>
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          style={inputStyle}
        />

        <label>Password</label>
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Your password"
          style={inputStyle}
        />

        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading ? "Logging in..." : "Log In"}
        </button>

        {message && <p role="status">{message}</p>}
      </form>

      <p>
        New to SUNNET? <Link href="/register">Create an account</Link>
      </p>
    </main>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: 14,
  margin: "8px 0 18px",
  border: "1px solid #ccc",
  borderRadius: 8,
  fontSize: 16,
};

const buttonStyle = {
  width: "100%",
  padding: 15,
  background: "#f58220",
  color: "white",
  border: "none",
  borderRadius: 8,
  fontSize: 17,
  fontWeight: "bold" as const,
};
