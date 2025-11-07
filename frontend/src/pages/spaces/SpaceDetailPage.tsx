import { useQuery, useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { getPublicSlots, getTenantSpaces } from '../../api/tenants';
import { createBooking } from '../../api/bookings';
import Loader from '../../components/common/Loader';
import { useAuth } from '../../hooks/useAuth';
import { formatTimeRange, toDateInputValue } from '../../utils/format';

const SpaceDetailPage = () => {
  const { slug = '', spaceId = '' } = useParams<{ slug: string; spaceId: string }>();
  const [selectedDate, setSelectedDate] = useState(toDateInputValue());
  const { isAuthenticated, authorizationHeader } = useAuth();

  const spaceQuery = useQuery({
    queryKey: ['space-info', slug],
    queryFn: () => getTenantSpaces(slug),
    enabled: Boolean(slug),
  });

  const slotsQuery = useQuery({
    queryKey: ['space-slots', slug, spaceId, selectedDate],
    queryFn: () => getPublicSlots(slug, spaceId, selectedDate),
    enabled: Boolean(slug && spaceId && selectedDate),
  });

  const bookingMutation = useMutation({
    mutationFn: (start: string) => {
      if (!authorizationHeader) {
        throw new Error('Missing authorization header');
      }
      return createBooking({ spaceId, start }, authorizationHeader);
    },
    onSuccess: () => {
      toast.success('Booking confirmed!');
      slotsQuery.refetch();
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message ?? 'Unable to create booking';
      toast.error(message);
    },
  });

  const handleDateChange = (event: FormEvent<HTMLInputElement>) => {
    setSelectedDate(event.currentTarget.value);
  };

  const space = spaceQuery.data?.find((item) => item.id === spaceId);

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-slate-900/50">
        <h2 className="text-2xl font-semibold text-amber-300">{space?.name ?? 'Space Details'}</h2>
        <p className="mt-2 text-sm text-slate-300">
          {space?.description || 'Select a date below to inspect available slots for this space.'}
        </p>
        <div className="mt-4 grid gap-3 text-sm text-slate-400 sm:grid-cols-2">
          <p>Slot duration: {space?.slotDurationMinutes ?? '-'} minutes</p>
          <p>Buffer between slots: {space?.bufferMinutes ?? '-'} minutes</p>
          <p>Tenant: {slug}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
        <label className="text-sm text-slate-200">
          Pick a date
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => handleDateChange(e)}
            className="ml-3 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
          />
        </label>
        {!isAuthenticated && (
          <p className="text-xs text-slate-400">
            Login to book slots. You can still explore public availability.
          </p>
        )}
      </div>

      {slotsQuery.isLoading && <Loader label="Fetching slots..." />}

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {slotsQuery.data?.slots.map((slot) => {
          const disabled = slot.isBooked || !isAuthenticated;
          return (
            <button
              key={slot.start}
              onClick={() => bookingMutation.mutate(slot.start)}
              disabled={disabled || bookingMutation.isPending}
              className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 text-left transition hover:border-amber-400/60 hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <p className="text-sm font-semibold text-amber-200">
                {formatTimeRange(slot.start, slot.end)}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                {slot.isBooked ? 'Already booked' : 'Available'}
              </p>
              {isAuthenticated && !slot.isBooked && (
                <span className="mt-4 inline-flex items-center text-xs font-semibold text-amber-300">
                  Book now →
                </span>
              )}
            </button>
          );
        })}
      </div>

      {!slotsQuery.isLoading && slotsQuery.data?.slots.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-700 bg-slate-900/40 p-8 text-center text-sm text-slate-400">
          No slots generated for this date. Try another day or contact the tenant.
        </div>
      )}
    </section>
  );
};

export default SpaceDetailPage;

