import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { getTenants } from '../api/tenants';
import Loader from '../components/common/Loader';
import { useAuth } from '../hooks/useAuth';

const HomePage = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['tenants'],
    queryFn: getTenants,
  });
  const { isAuthenticated } = useAuth();

  return (
    <section className="space-y-8">
      <div className="rounded-2xl bg-slate-900/70 p-8 shadow-lg shadow-slate-900/40">
        <h1 className="text-3xl font-semibold text-amber-300">Discover Tenants</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-300">
          Browse spaces across all tenants, check availability in real-time, and book instantly.{' '}
          {isAuthenticated
            ? 'Use the navigation above to check your bookings or access admin tools.'
            : 'Create an account or log in to manage your reservations and receive updates.'}
        </p>
      </div>

      {isLoading && <Loader label="Fetching tenants..." />}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data?.map((tenant) => (
          <Link
            to={`/tenants/${tenant.slug}/spaces`}
            key={tenant.id}
            className="group rounded-xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-amber-400/60 hover:bg-slate-900"
          >
            <h3 className="text-lg font-semibold text-amber-200 group-hover:text-amber-300">
              {tenant.name}
            </h3>
            <p className="mt-2 text-sm text-slate-300">Slug: {tenant.slug}</p>
            {tenant.timezone && (
              <p className="mt-1 text-xs text-slate-400">Timezone: {tenant.timezone}</p>
            )}
            <span className="mt-4 inline-flex items-center text-xs font-semibold text-amber-300">
              View spaces →
            </span>
          </Link>
        ))}
      </div>

      {!isLoading && !data?.length && (
        <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/40 p-8 text-center text-sm text-slate-400">
          No tenants found yet. Check back soon!
        </div>
      )}
    </section>
  );
};

export default HomePage;

