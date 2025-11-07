import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import { getTenantSpaces } from '../../api/tenants';
import Loader from '../../components/common/Loader';

const TenantSpacesPage = () => {
  const { slug = '' } = useParams<{ slug: string }>();

  const { data, isLoading } = useQuery({
    queryKey: ['tenant-spaces', slug],
    queryFn: () => getTenantSpaces(slug),
    enabled: Boolean(slug),
  });

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-slate-900/50 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-amber-300 capitalize">{slug.replace(/-/g, ' ')}</h2>
          <p className="mt-2 text-sm text-slate-300">
            Explore available spaces below. Select a space to inspect availability and book a slot.
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-amber-400 hover:text-amber-300"
        >
          ← All tenants
        </Link>
      </div>

      {isLoading && <Loader label="Loading spaces..." />}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data?.map((space) => (
          <Link
            to={`/tenants/${slug}/spaces/${space.id}`}
            key={space.id}
            className="group rounded-xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-amber-400/60 hover:bg-slate-900"
          >
            <h3 className="text-lg font-semibold text-amber-200 group-hover:text-amber-300">
              {space.name}
            </h3>
            <p className="mt-2 text-sm text-slate-300">{space.description || 'No description provided.'}</p>
            <p className="mt-4 text-xs text-slate-400">
              Duration: {space.slotDurationMinutes} mins • Buffer: {space.bufferMinutes} mins
            </p>
            <span className="mt-4 inline-flex items-center text-xs font-semibold text-amber-300">
              View slots →
            </span>
          </Link>
        ))}
      </div>

      {!isLoading && !data?.length && (
        <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/40 p-8 text-center text-sm text-slate-400">
          No spaces published yet for this tenant.
        </div>
      )}
    </section>
  );
};

export default TenantSpacesPage;

