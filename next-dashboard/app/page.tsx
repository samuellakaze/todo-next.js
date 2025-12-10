"use client"

import React, { useState, type FormEvent, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";


export default function SigninPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const valid = email.trim() !== "" && password.length >= 6;

  const handleSubmit = async (e?: FormEvent) => {
    e?.preventDefault();

    if (!valid) {
      setMessage("Please enter a valid email and password (at least 6 characters).");
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const res = await fetch("/api/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessage(data?.message ?? "Signin failed");
      } else {
        setMessage(`Signin successful! Redirecting...`);
      
        setTimeout(() => router.push("/dashboard"), 1000);
      }
    } catch (err: any) {
      setMessage(err?.message ?? String(err));
    } finally {
      setLoading(false);
    }
  };

  

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 p-4">
    <div className="w-full max-w-2xl bg-white p-12 rounded-2xl shadow-2xl">
      <h2 className="text-4xl font-bold mb-2 text-slate-800">Welcome back</h2>
      <p className="text-slate-500 mb-8">Sign in to your account to continue</p>
      
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="flex flex-col gap-4"
        >
          <label className="flex flex-col">
            <span className="font-semibold">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === 'Enter') void handleSubmit(); }}
              className="border p-2 rounded"
              required
            />
          </label>

          <label className="flex flex-col">
            <span className="font-semibold">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
              onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => { if (e.key === 'Enter') void handleSubmit(); }}
              className="border p-2 rounded"
              required
            />
          </label>

          <div className="flex items-center justify-between">
            <button
              type="submit"
               
              disabled={!valid || loading}
              className={`px-4 py-2 rounded bg-blue-500 text-white font-bold ${(!valid || loading) ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
            <button
              type="button"
              onClick={() => { setEmail(''); setPassword(''); setMessage(null); }}
              className="px-3 py-2 rounded border"
            >
              Clear
            </button>
            <p className="text-slate-600"> Don't already have an account? 
          <Link href="/signup" className="text-blue-600 font-semibold hover:underline ml-1">Sign up</Link>
        </p>
          </div>
        </form>

        {message && <p className="mt-4 text-sm">{message}</p>}
      </div>
    </div>
  );
}
