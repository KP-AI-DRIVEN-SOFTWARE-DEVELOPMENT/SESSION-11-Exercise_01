export function hasOwnerOverlap(bookings, { owner, date, startTime, endTime, excludeId = null }) {
  return bookings.some((b) => {
    if (b.cancelled_at !== null) return false;
    if (excludeId !== null && b.id === excludeId) return false;
    if (b.owner !== owner || b.date !== date) return false;
    return b.start_time < endTime && b.end_time > startTime;
  });
}
