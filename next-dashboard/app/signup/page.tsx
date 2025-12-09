"use client"

import React, { useState, type FormEvent, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";


export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const valid = email.trim() !== "" && password.length >= 6 && password === confirm;

  const handleSubmit = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!valid) {
      setMessage("Please fill fields correctly. Passwords must match and be at least 6 characters.");
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      }); 
      
      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Signup failed");
      setMessage(`Signup successful! Redirecting to sign in...`);
      setEmail("");
      setPassword("");
      setConfirm("");

      
      setTimeout(() => router.push("/signin"), 1500);
    } catch (err: any) {
      setMessage(err?.message ?? String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 p-4">
    <div className="w-full max-w-2xl bg-white p-12 rounded-2xl shadow-2xl">
      <h2 className="text-4xl font-bold mb-2 text-slate-800">Create an account</h2>
      <p className="text-slate-500 mb-8">Join us and start managing your tasks</p>
      
      <form
        onSubmit={(e) => void handleSubmit(e)}
        className="flex flex-col gap-6"
      >
        <div className="flex flex-col">
          <label className="block text-lg font-semibold text-slate-700 mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            className="border-2 border-slate-300 p-4 rounded-lg text-lg "
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="block text-lg font-semibold text-slate-700 mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
            className="border-2 border-slate-300 p-4 rounded-lg text-lg"
            placeholder="At least 6 characters"
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="block text-lg font-semibold text-slate-700 mb-2">Confirm password</label>
          <input
            type="password"
            value={confirm}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setConfirm(e.target.value)}
            className="border-2 border-slate-300 p-4 rounded-lg text-lg "
            placeholder="Repeat your password"
            required
          />
        </div>

        <div className="flex items-center gap-4 pt-4">
          <button
            type="submit"
            disabled={!valid || loading}
            className={`flex-1 px-6 py-3 rounded-lg bg-blue-600 text-white text-lg font-semibold hover:bg-blue-700 transition ${(!valid || loading) ? 'opacity-60 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Creating account...' : 'Create account'}
          </button>
          <button
            type="button"
            onClick={() => { setEmail(''); setPassword(''); setConfirm(''); setMessage(null); }}
            className="px-6 py-3 rounded-lg border-2 border-slate-300 text-slate-700 text-lg font-semibold hover:bg-slate-50"
          >
            Clear
          </button>
        </div>
      </form>

      {message && <p className="mt-6 text-center text-lg text-red-600 font-semibold">{message}</p>}
      
      <div className="mt-8 text-center">
        <p className="text-slate-600">Already have an account? 
          <Link href="/signin" className="text-blue-600 font-semibold hover:underline ml-1">Sign in</Link>
        </p>
      </div>
    </div>
  </div>
);
}