'use client';

import {useState} from 'react';
import {useRouter} from 'next/navigation';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3001';

export default function LoginPage () {
  const router = useRouter ();
  const [email, setEmail] = useState ('');
  const [password, setPassword] = useState ('');
  const [loading, setLoading] = useState (false);
  const [error, setError] = useState ('');

  async function handleSubmit (e) {
    e.preventDefault ();
    setError ('');
    setLoading (true);
    try {
      const res = await fetch (`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify ({email, password}),
      });
      const data = await res.json ();
      if (!res.ok) throw new Error (data.message || 'Login failed');

      // Save auth
      localStorage.setItem ('token', data.token);
      localStorage.setItem ('user', JSON.stringify (data.user));

      // Redirect to home
      router.push ('/');
    } catch (err) {
      setError (err.message);
    } finally {
      setLoading (false);
    }
  }

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-gradient-to-br from-[#0b1a2a] to-[#0e2433] px-4 text-white">
      <h1 className="text-3xl md:text-4xl font-bold mb-2">Sign in to Sencha</h1>
      <p className="text-white/80 mb-8">Use your email and password.</p>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 shadow-lg"
      >
        {/* Email */}
        <label className="block text-sm mb-2">Email</label>
        <input
          value={email}
          onChange={e => setEmail (e.target.value)}
          type="email"
          placeholder="name@university.edu"
          required
          className="w-full p-3 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-sky-400 mb-4"
        />

        {/* Password */}
        <label className="block text-sm mb-2">Password</label>
        <input
          value={password}
          onChange={e => setPassword (e.target.value)}
          type="password"
          placeholder="••••••••"
          required
          className="w-full p-3 rounded-lg border border-white/20 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-sky-400 mb-6"
        />

        {/* Error */}
        {error &&
          <div className="w-full p-3 rounded-lg border border-pink-500/40 bg-pink-500/20 text-sm mb-4">
            {error}
          </div>}

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg font-bold bg-sky-400 text-[#0b1a2a] hover:bg-sky-300 transition-colors disabled:opacity-70"
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}
