import { useState } from 'react';
import type { FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { register } from '../../api/auth';
import type { RegisterPayload } from '../../api/auth';
import { useNavigate } from 'react-router-dom';

const defaultPayload: RegisterPayload = {
  tenantSlug: '',
  tenantName: '',
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  phoneNumber: '',
};

const RegisterPage = () => {
  const [form, setForm] = useState(defaultPayload);
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: register,
    onSuccess: (data) => {
      toast.success(`Registered! OTP: ${data.data.otp}`);
      navigate('/confirm-email', {
        state: { email: form.email, tenantSlug: form.tenantSlug, otp: data.data.otp },
      });
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message ?? 'Registration failed';
      toast.error(message);
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload = {
      ...form,
      tenantSlug: form.tenantSlug?.trim() || undefined,
      tenantName: form.tenantName?.trim() || undefined,
      phoneNumber: form.phoneNumber?.trim() || undefined,
    };
    mutation.mutate(payload);
  };

  const updateField = (field: keyof RegisterPayload) => (value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section className="mx-auto max-w-xl rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl shadow-slate-900/50">
      <h2 className="text-2xl font-semibold text-amber-300">Create your account</h2>
      <p className="mt-2 text-sm text-slate-300">
        Provide tenant details only if you want to create or join a specific tenant. Otherwise you
        can leave them blank and still book any space.
      </p>
      <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
        <div className="grid gap-2">
          <label className="text-sm text-slate-200">Tenant Slug (optional)</label>
          <input
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
            value={form.tenantSlug}
            onChange={(e) => updateField('tenantSlug')(e.target.value)}
            placeholder="demo-club"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-sm text-slate-200">Tenant Name (optional)</label>
          <input
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
            value={form.tenantName}
            onChange={(e) => updateField('tenantName')(e.target.value)}
            placeholder="Demo Sports Club"
          />
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="grid gap-2">
            <label className="text-sm text-slate-200">First Name</label>
            <input
              required
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
              value={form.firstName}
              onChange={(e) => updateField('firstName')(e.target.value)}
              placeholder="Jane"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-sm text-slate-200">Last Name</label>
            <input
              required
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
              value={form.lastName}
              onChange={(e) => updateField('lastName')(e.target.value)}
              placeholder="Doe"
            />
          </div>
        </div>
        <div className="grid gap-2">
          <label className="text-sm text-slate-200">Email</label>
          <input
            required
            type="email"
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
            value={form.email}
            onChange={(e) => updateField('email')(e.target.value)}
            placeholder="you@example.com"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-sm text-slate-200">Phone (optional)</label>
          <input
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
            value={form.phoneNumber}
            onChange={(e) => updateField('phoneNumber')(e.target.value)}
            placeholder="+2012..."
          />
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="grid gap-2">
            <label className="text-sm text-slate-200">Password</label>
            <input
              required
              type="password"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
              value={form.password}
              onChange={(e) => updateField('password')(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <label className="text-sm text-slate-200">Confirm Password</label>
            <input
              required
              type="password"
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
              value={form.confirmPassword}
              onChange={(e) => updateField('confirmPassword')(e.target.value)}
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={mutation.isPending}
          className="mt-4 rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {mutation.isPending ? 'Creating account...' : 'Register'}
        </button>
      </form>
    </section>
  );
};

export default RegisterPage;

