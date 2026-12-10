"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo, LockIcon } from "../Icons";

export default function AdminLogin({ configured }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        router.refresh();
        return;
      }
      setError(data.message || "Could not sign in");
    } catch {
      setError("Network problem. Try again.");
    }
    setBusy(false);
  }

  return (
    <div className="grid min-h-screen place-items-center px-4">
      <form onSubmit={submit} className="card w-full max-w-sm p-8">
        <Logo />
        <h1 className="mt-6 text-3xl font-semibold text-cream">Owner sign in</h1>
        <p className="mt-1 text-sm text-muted">Orders, shipping and cash collected.</p>

        {!configured && (
          <p className="mt-5 rounded-xl border border-gold/60 bg-gold-soft/60 px-4 py-3 text-sm">
            Set <code>ADMIN_PASSWORD</code> and <code>ADMIN_SESSION_SECRET</code> in <code>.env.local</code>, then restart the site.
          </p>
        )}

        <div className="field mt-6">
          <label htmlFor="admin-password">Password</label>
          <input id="admin-password" type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
        </div>
        {error && <p className="field-error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-primary mt-5 w-full" disabled={busy || !configured}>
          <LockIcon width={18} height={18} /> {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
