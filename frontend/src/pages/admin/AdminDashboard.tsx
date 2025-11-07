import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  listAdminSpaces,
  createSpace,
  updateAvailability,
  getAvailability,
} from '../../api/spaces';
import type { AvailabilityRule } from '../../api/spaces';
import { useAuth } from '../../hooks/useAuth';
import Loader from '../../components/common/Loader';
import { getTenantBookings, cancelBooking } from '../../api/bookings';
import { formatDateTime } from '../../utils/format';

const weekDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

interface SpaceForm {
  name: string;
  description: string;
  slotDurationMinutes: number;
  bufferMinutes: number;
}

const defaultSpaceForm: SpaceForm = {
  name: '',
  description: '',
  slotDurationMinutes: 60,
  bufferMinutes: 15,
};

const AdminDashboard = () => {
  const { authorizationHeader } = useAuth();
  const [spaceForm, setSpaceForm] = useState(defaultSpaceForm);
  const [selectedSpaceId, setSelectedSpaceId] = useState<string | null>(null);
  const [availabilityDraft, setAvailabilityDraft] = useState<AvailabilityRule[]>([]);
  const [newRule, setNewRule] = useState<AvailabilityRule>({
    dayOfWeek: 0,
    startTime: '09:00',
    endTime: '17:00',
    isActive: true,
  });

  const spacesQuery = useQuery({
    queryKey: ['admin-spaces'],
    queryFn: () => listAdminSpaces(authorizationHeader!),
    enabled: Boolean(authorizationHeader),
  });

  const bookingsQuery = useQuery({
    queryKey: ['tenant-bookings'],
    queryFn: () => getTenantBookings(authorizationHeader!),
    enabled: Boolean(authorizationHeader),
  });

  const availabilityQuery = useQuery({
    queryKey: ['space-availability', selectedSpaceId],
    queryFn: () => getAvailability(selectedSpaceId!, authorizationHeader!),
    enabled: Boolean(selectedSpaceId && authorizationHeader),
  });

  useEffect(() => {
    if (!selectedSpaceId && spacesQuery.data?.length) {
      setSelectedSpaceId(spacesQuery.data[0].id);
    }
  }, [spacesQuery.data, selectedSpaceId]);

  useEffect(() => {
    if (availabilityQuery.data) {
      setAvailabilityDraft(availabilityQuery.data);
    } else {
      setAvailabilityDraft([]);
    }
  }, [availabilityQuery.data, selectedSpaceId]);

  const createSpaceMutation = useMutation({
    mutationFn: () => createSpace(spaceForm, authorizationHeader!),
    onSuccess: (space) => {
      toast.success('Space created');
      setSpaceForm(defaultSpaceForm);
      spacesQuery.refetch();
      setSelectedSpaceId(space.id);
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message ?? 'Failed to create space';
      toast.error(message);
    },
  });

  const updateAvailabilityMutation = useMutation({
    mutationFn: () => updateAvailability(selectedSpaceId!, availabilityDraft, authorizationHeader!),
    onSuccess: (rules) => {
      toast.success('Availability updated');
      setAvailabilityDraft(rules);
      availabilityQuery.refetch();
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message ?? 'Failed to update availability';
      toast.error(message);
    },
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

  const handleSpaceSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    createSpaceMutation.mutate();
  };

  const handleAddRule = () => {
    if (!selectedSpaceId) return;
    if (!newRule.startTime || !newRule.endTime) {
      toast.error('Provide both start and end time');
      return;
    }
    if (newRule.endTime <= newRule.startTime) {
      toast.error('End time must be after start time');
      return;
    }
    setAvailabilityDraft((prev) => [...prev, { ...newRule }]);
  };

  const handleRemoveRule = (index: number) => {
    setAvailabilityDraft((prev) => prev.filter((_, i) => i !== index));
  };

  const selectedSpace = useMemo(
    () => spacesQuery.data?.find((space) => space.id === selectedSpaceId),
    [spacesQuery.data, selectedSpaceId],
  );

  return (
    <section className="space-y-8">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-slate-900/50">
        <h2 className="text-2xl font-semibold text-amber-300">Admin Dashboard</h2>
        <p className="mt-2 text-sm text-slate-300">
          Manage your tenant&apos;s spaces, recurring availability rules, and bookings. All times are
          treated in the Africa/Cairo timezone.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-amber-200">Create space</h3>
          <form onSubmit={handleSpaceSubmit} className="mt-4 grid gap-3">
            <input
              required
              placeholder="Space name"
              value={spaceForm.name}
              onChange={(e) => setSpaceForm((prev) => ({ ...prev, name: e.target.value }))}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
            />
            <textarea
              rows={3}
              placeholder="Description"
              value={spaceForm.description}
              onChange={(e) => setSpaceForm((prev) => ({ ...prev, description: e.target.value }))}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="text-xs text-slate-400">
                Slot duration (minutes)
                <input
                  type="number"
                  min={5}
                  value={spaceForm.slotDurationMinutes}
                  onChange={(e) =>
                    setSpaceForm((prev) => ({
                      ...prev,
                      slotDurationMinutes: Number(e.target.value),
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
                />
              </label>
              <label className="text-xs text-slate-400">
                Buffer (minutes)
                <input
                  type="number"
                  min={0}
                  value={spaceForm.bufferMinutes}
                  onChange={(e) =>
                    setSpaceForm((prev) => ({
                      ...prev,
                      bufferMinutes: Number(e.target.value),
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={createSpaceMutation.isPending}
              className="mt-2 rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {createSpaceMutation.isPending ? 'Creating...' : 'Create space'}
            </button>
          </form>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-amber-200">Spaces</h3>
          {spacesQuery.isLoading && <Loader label="Loading spaces..." />}
          <ul className="mt-4 space-y-3">
            {spacesQuery.data?.map((space) => (
              <li
                key={space.id}
                className={`cursor-pointer rounded-xl border px-4 py-3 transition ${
                  space.id === selectedSpaceId
                    ? 'border-amber-400 bg-amber-400/10 text-amber-200'
                    : 'border-slate-800 bg-slate-900/60 hover:border-amber-300/40'
                }`}
                onClick={() => setSelectedSpaceId(space.id)}
              >
                <p className="text-sm font-semibold">{space.name}</p>
                <p className="text-xs text-slate-400">{space.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-amber-200">
            Availability rules {selectedSpace ? `for ${selectedSpace.name}` : ''}
          </h3>
          {availabilityQuery.isLoading && <Loader label="Fetching rules..." />}
        </div>

        {selectedSpaceId ? (
          <div className="mt-4 space-y-4">
            <div className="flex flex-wrap items-end gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <label className="text-xs text-slate-400">
                Day
                <select
                  value={newRule.dayOfWeek}
                  onChange={(e) =>
                    setNewRule((prev) => ({
                      ...prev,
                      dayOfWeek: Number(e.target.value),
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
                >
                  {weekDays.map((day, index) => (
                    <option key={day} value={index}>
                      {day}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-xs text-slate-400">
                Start
                <input
                  type="time"
                  value={newRule.startTime}
                  onChange={(e) => setNewRule((prev) => ({ ...prev, startTime: e.target.value }))}
                  className="mt-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
                />
              </label>
              <label className="text-xs text-slate-400">
                End
                <input
                  type="time"
                  value={newRule.endTime}
                  onChange={(e) => setNewRule((prev) => ({ ...prev, endTime: e.target.value }))}
                  className="mt-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 focus:border-amber-400 focus:outline-none"
                />
              </label>
              <label className="flex items-center gap-2 text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={newRule.isActive}
                  onChange={(e) => setNewRule((prev) => ({ ...prev, isActive: e.target.checked }))}
                  className="h-4 w-4 rounded border-slate-600 bg-slate-950 text-amber-400 focus:ring-amber-400"
                />
                Active
              </label>
              <button
                type="button"
                onClick={handleAddRule}
                className="rounded-lg bg-amber-400 px-3 py-2 text-xs font-semibold text-slate-900 transition hover:bg-amber-300"
              >
                Add rule
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-800">
              <table className="min-w-full divide-y divide-slate-800 text-xs text-slate-200">
                <thead className="bg-slate-900/90 uppercase tracking-wide text-slate-400">
                  <tr>
                    <th className="px-3 py-3 text-left">Day</th>
                    <th className="px-3 py-3 text-left">Start</th>
                    <th className="px-3 py-3 text-left">End</th>
                    <th className="px-3 py-3 text-left">Active</th>
                    <th className="px-3 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {availabilityDraft.map((rule, index) => (
                    <tr key={`${rule.dayOfWeek}-${rule.startTime}-${rule.endTime}-${index}`}>
                      <td className="px-3 py-3">{weekDays[rule.dayOfWeek]}</td>
                      <td className="px-3 py-3">{rule.startTime}</td>
                      <td className="px-3 py-3">{rule.endTime}</td>
                      <td className="px-3 py-3">{rule.isActive ? 'Yes' : 'No'}</td>
                      <td className="px-3 py-3">
                        <button
                          onClick={() => handleRemoveRule(index)}
                          className="rounded-lg border border-amber-300/60 px-3 py-1 text-xs font-semibold text-amber-300 transition hover:border-amber-200 hover:text-amber-200"
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                  {!availabilityDraft.length && (
                    <tr>
                      <td colSpan={5} className="px-3 py-4 text-center text-slate-400">
                        No availability configured yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <button
              type="button"
              disabled={!availabilityDraft.length || updateAvailabilityMutation.isPending}
              onClick={() => updateAvailabilityMutation.mutate()}
              className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {updateAvailabilityMutation.isPending ? 'Saving...' : 'Save availability'}
            </button>
          </div>
        ) : (
          <p className="text-sm text-slate-400">Create a space to define availability rules.</p>
        )}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-amber-200">Tenant bookings</h3>
          {bookingsQuery.isLoading && <Loader label="Loading bookings..." />}
        </div>
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-800">
          <table className="min-w-full divide-y divide-slate-800 text-xs text-slate-200">
            <thead className="bg-slate-900/90 uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-3 py-3 text-left">Space</th>
                <th className="px-3 py-3 text-left">User</th>
                <th className="px-3 py-3 text-left">Start</th>
                <th className="px-3 py-3 text-left">End</th>
                <th className="px-3 py-3 text-left">Status</th>
                <th className="px-3 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {bookingsQuery.data?.map((booking) => (
                <tr key={booking._id}>
                  <td className="px-3 py-3">
                    <p className="font-semibold text-amber-200">{booking.spaceId?.name}</p>
                    <p className="text-slate-400">{booking.spaceId?.description}</p>
                  </td>
                  <td className="px-3 py-3 text-slate-300">
                    {booking.userId?.firstName} {booking.userId?.lastName}
                    <p className="text-xs text-slate-400">{booking.userId?.email}</p>
                  </td>
                  <td className="px-3 py-3 text-slate-300">{formatDateTime(booking.start)}</td>
                  <td className="px-3 py-3 text-slate-300">{formatDateTime(booking.end)}</td>
                  <td className="px-3 py-3 text-slate-300">{booking.status}</td>
                  <td className="px-3 py-3">
                    <button
                      disabled={booking.status !== 'confirmed' || cancelMutation.isPending}
                      onClick={() => cancelMutation.mutate(booking._id)}
                      className="rounded-lg border border-amber-300/60 px-3 py-1 font-semibold text-amber-300 transition hover:border-amber-200 hover:text-amber-200 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
              {!bookingsQuery.isLoading && !bookingsQuery.data?.length && (
                <tr>
                  <td colSpan={6} className="px-3 py-6 text-center text-slate-400">
                    No bookings yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;

