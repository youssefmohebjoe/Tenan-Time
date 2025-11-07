import { useState } from 'react';
import type { FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { adminLogin, login } from '../../api/auth';
import type { LoginPayload } from '../../api/auth';
import { useAuth } from '../../hooks/useAuth';

interface LocationState {
  from?: Location;
  email?: string;
  tenantSlug?: string;
}

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login: setAuth } = useAuth();
  const preset = (location.state as LocationState) ?? {};

  const [form, setForm] = useState<LoginPayload>({
    email: preset.email ?? '',
    tenantSlug: preset.tenantSlug ?? '',
    password: '',
  });
  const [asAdmin, setAsAdmin] = useState(false);

  const mutation = useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const trimmed = {
        ...payload,
        email: payload.email.trim(),
        tenantSlug: payload.tenantSlug?.trim() || undefined,
      };
      const response = asAdmin ? await adminLogin(trimmed) : await login(trimmed);
      return response;
    },
    onSuccess: (data) => {
      const { tokens, user } = data.data;
      setAuth({
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
        tokenType: tokens.tokenType,
        user,
      });
      toast.success('Logged in successfully');
      const redirectTo = preset.from?.pathname ?? (tokens.tokenType === 'System' ? '/admin' : '/');
      navigate(redirectTo, { replace: true });
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message ?? 'Login failed';
      toast.error(message);
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    mutation.mutate(form);
  };

  return (
    <section className="mx-auto max-w-lg rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl shadow-slate-900/50">
      <h2 className="text-2xl font-semibold text-amber-300">Welcome back</h2>
      <p className="mt-2 text-sm text-slate-300">
        Use your credentials to access bookings. Toggle admin mode if you want to manage spaces for
        your tenant.
      </p>
      <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
        <div className="grid gap-2">
          <label className="text-sm text-slate-200">Email</label>
          <input
            required
            type="email"
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            placeholder="you@example.com"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-sm text-slate-200">Tenant Slug (optional)</label>
          <input
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
            value={form.tenantSlug ?? ''}
            onChange={(e) => setForm((prev) => ({ ...prev, tenantSlug: e.target.value }))}
            placeholder="demo-club"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-sm text-slate-200">Password</label>
          <input
            required
            type="password"
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
            value={form.password}
            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
          />
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={asAdmin}
            onChange={(e) => setAsAdmin(e.target.checked)}
            className="h-4 w-4 rounded border-slate-600 bg-slate-950 text-amber-400 focus:ring-amber-400"
          />
          Login as tenant admin (requires tenant slug)
        </label>
        <button
          type="submit"
          disabled={mutation.isPending}
          className="mt-4 rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {mutation.isPending ? 'Signing in...' : 'Login'}
        </button>
      </form>
    </section>
  );
};

export default LoginPage;

