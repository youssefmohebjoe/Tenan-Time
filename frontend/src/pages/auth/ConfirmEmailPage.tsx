import { useState } from 'react';
import type { FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { confirmEmail } from '../../api/auth';
import type { ConfirmEmailPayload } from '../../api/auth';

interface ConfirmEmailState {
  email?: string;
  tenantSlug?: string;
  otp?: number;
}

const defaultPayload: ConfirmEmailPayload = {
  email: '',
  OTP: '',
  tenantSlug: '',
};

const ConfirmEmailPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const preset = (location.state as ConfirmEmailState) ?? {};
  const [form, setForm] = useState<ConfirmEmailPayload>({
    ...defaultPayload,
    email: preset.email ?? '',
    tenantSlug: preset.tenantSlug ?? '',
    OTP: preset.otp?.toString() ?? '',
  });

  const mutation = useMutation({
    mutationFn: confirmEmail,
    onSuccess: () => {
      toast.success('Email confirmed! You can now log in.');
      navigate('/login', { state: { email: form.email, tenantSlug: form.tenantSlug } });
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message ?? 'Invalid OTP';
      toast.error(message);
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload = {
      ...form,
      tenantSlug: form.tenantSlug?.trim() || undefined,
      OTP: form.OTP.trim(),
    };
    mutation.mutate(payload);
  };

  return (
    <section className="mx-auto max-w-lg rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl shadow-slate-900/50">
      <h2 className="text-2xl font-semibold text-amber-300">Confirm your email</h2>
      <p className="mt-2 text-sm text-slate-300">
        Enter the 6-digit OTP sent to your email address. If you created a tenant during
        registration, include the tenant slug to ensure we confirm the correct account.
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
          <label className="text-sm text-slate-200">OTP</label>
          <input
            required
            inputMode="numeric"
            pattern="\d{6}"
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
            value={form.OTP}
            onChange={(e) => setForm((prev) => ({ ...prev, OTP: e.target.value }))}
            placeholder="123456"
          />
        </div>
        <button
          type="submit"
          disabled={mutation.isPending}
          className="mt-4 rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {mutation.isPending ? 'Confirming...' : 'Confirm Email'}
        </button>
      </form>
    </section>
  );
};

export default ConfirmEmailPage;

