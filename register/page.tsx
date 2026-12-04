
"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState("buyer");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            phone,
            account_type: accountType,
          },
        },
      });

      if (error) throw error;

      setMessage(
        "Registration successful! Check your email if confirmation is required."
      );
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 480, margin: "50px auto", padding: 24 }}>
      <h1 style={{ color: "#159447", fontSize: 32 }}>Join SUNNET</h1>
      <p>Create your free marketplace account.</p>

      <form onSubmit={handleRegister}>
        <label>Full name</label>
        <input
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Your full name"
          style={inputStyle}
        />

        <label>Phone number</label>
        <input
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Your phone number"
          style={inputStyle}
        />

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
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 6 characters"
          style={inputStyle}
        />

        <label>Account type</label>
        <select
          value={accountType}
          onChange={(e) => setAccountType(e.target.value)}
          style={inputStyle}
        >
          <option value="buyer">Buyer account</option>
          <option value="seller">Seller account</option>
        </select>

        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading ? "Creating account..." : "Create Account"}
        </button>

        {message && <p role="status">{message}</p>}
      </form>

      <p>
        Already have an account? <Link href="/login">Log in</Link>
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
  background: "#159447",
  color: "white",
  border: "none",
  borderRadius: 8,
  fontSize: 17,
  fontWeight: "bold" as const,
};
