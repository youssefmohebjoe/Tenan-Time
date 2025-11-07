import { useQuery, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { cancelBooking, getMyBookings } from '../../api/bookings';
import Loader from '../../components/common/Loader';
import { useAuth } from '../../hooks/useAuth';
import { formatDateTime } from '../../utils/format';

const MyBookingsPage = () => {
  const { authorizationHeader } = useAuth();

  const bookingsQuery = useQuery({
    queryKey: ['my-bookings'],
    queryFn: () => getMyBookings(authorizationHeader!),
    enabled: Boolean(authorizationHeader),
  });

  const cancelMutation = useMutation({
    mutationFn: (bookingId: string) => cancelBooking(bookingId, authorizationHeader!),
    onSuccess: () => {
      toast.success('Booking cancelled');
      bookingsQuery.refetch();
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message ?? 'Unable to cancel booking';
      toast.error(message);
    },
  });

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-slate-900/50">
        <h2 className="text-2xl font-semibold text-amber-300">My Bookings</h2>
        <p className="mt-2 text-sm text-slate-300">
          View your upcoming reservations. You can cancel any confirmed booking directly from here.
        </p>
      </div>

      {bookingsQuery.isLoading && <Loader label="Loading bookings..." />}

      <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/70">
        <table className="min-w-full divide-y divide-slate-800 text-sm text-slate-200">
          <thead className="bg-slate-900/90 text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-4 py-3 text-left">Space</th>
              <th className="px-4 py-3 text-left">Date & Time</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {bookingsQuery.data?.map((booking) => (
              <tr key={booking._id} className="hover:bg-slate-900">
                <td className="px-4 py-3">
                  <p className="font-semibold text-amber-200">{booking.spaceId?.name ?? '—'}</p>
                  <p className="mt-1 text-xs text-slate-400">{booking.spaceId?.description ?? ''}</p>
                </td>
                <td className="px-4 py-3 text-xs text-slate-300">
                  <p>Start: {formatDateTime(booking.start)}</p>
                  <p>End: {formatDateTime(booking.end)}</p>
                </td>
                <td className="px-4 py-3 text-xs">
                  <span
                    className="inline-flex rounded-full bg-amber-400/10 px-3 py-1 font-semibold text-amber-300"
                  >
                    {booking.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button
                    disabled={booking.status !== 'confirmed' || cancelMutation.isPending}
                    onClick={() => cancelMutation.mutate(booking._id)}
                    className="rounded-lg border border-amber-400/40 px-3 py-2 text-xs font-semibold text-amber-300 transition hover:border-amber-300 hover:text-amber-200 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    Cancel
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!bookingsQuery.isLoading && !bookingsQuery.data?.length && (
        <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/40 p-8 text-center text-sm text-slate-400">
          You do not have any bookings yet.
        </div>
      )}
    </section>
  );
};

export default MyBookingsPage;

