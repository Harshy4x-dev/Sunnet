
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function DashboardPage() {
  const router = useRouter();
  const [name, setName] = useState("SUNNET Member");
  const [role, setRole] = useState("buyer");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/login");
        return;
      }

      const { data } = await supabase
        .from("profiles")
        .select("full_name, role")
        .eq("id", user.id)
        .maybeSingle();

      setName(data?.full_name || user.email || "SUNNET Member");
      setRole(data?.role || "buyer");
      setLoading(false);
    }

    loadUser();
  }, [router]);

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/login");
  }

  if (loading) {
    return <main style={{ padding: 30 }}>Loading dashboard...</main>;
  }

  return (
    <main style={{
      minHeight: "100vh",
      padding: 24,
      background: "#f8fafc",
      fontFamily: "Arial, sans-serif"
    }}>
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h1 style={{ color: "#159447" }}>SUNNET</h1>
        <button onClick={logout} style={{
          padding: 12,
          background: "#f58220",
          color: "white",
          border: 0,
          borderRadius: 8
        }}>Log Out</button>
      </header>

      <section style={{
        background: "#fff0df",
        padding: 25,
        borderRadius: 14,
        marginTop: 25
      }}>
        <h2>Welcome, {name}!</h2>
        <p>Account type: {role}</p>
        <p>Welcome to your SUNNET marketplace dashboard.</p>
      </section>

      <section style={{
        display: "grid",
        gap: 15,
        marginTop: 25
      }}>
        <Link href="/" style={cardStyle}>
          Browse Marketplace
        </Link>

        {role === "buyer" && (
          <Link href="/register" style={cardStyle}>
            Become a Seller
          </Link>
        )}
      </section>
    </main>
  );
}

const cardStyle = {
  display: "block",
  padding: 22,
  background: "white",
  border: "1px solid #ddd",
  borderRadius: 12,
  color: "#159447",
  fontWeight: "bold",
  textDecoration: "none"
};
