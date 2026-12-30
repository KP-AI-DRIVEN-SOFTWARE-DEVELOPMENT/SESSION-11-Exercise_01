import test from 'node:test';
import assert from 'node:assert/strict';
import { hasOwnerOverlap } from '../server/booking-rules.js';

const baseBookings = [
  { id: 1, room_id: 1, owner: 'Nam', date: '2026-12-14', start_time: '09:00', end_time: '10:00', cancelled_at: null },
  { id: 2, room_id: 2, owner: 'Hà', date: '2026-12-14', start_time: '13:30', end_time: '14:30', cancelled_at: null },
  { id: 3, room_id: 3, owner: 'Nam', date: '2026-12-15', start_time: '14:00', end_time: '15:30', cancelled_at: '2026-12-10T00:00:00.000Z' },
];

test('1. Đường đúng: cùng người khác khung giờ được phép', () => {
  const overlap = hasOwnerOverlap(baseBookings, {
    owner: 'Nam',
    date: '2026-12-14',
    startTime: '11:00',
    endTime: '12:00',
  });
  assert.equal(overlap, false);
});

test('2. Từ chối: cùng người chồng giờ dù khác phòng', () => {
  const overlap = hasOwnerOverlap(baseBookings, {
    owner: 'Nam',
    date: '2026-12-14',
    startTime: '09:30',
    endTime: '10:30',
  });
  assert.equal(overlap, true);
});

test('3. Ranh giới: lịch liền kề không tính là chồng giờ', () => {
  const overlap = hasOwnerOverlap(baseBookings, {
    owner: 'Nam',
    date: '2026-12-14',
    startTime: '10:00',
    endTime: '11:00',
  });
  assert.equal(overlap, false);
});

test('4. Ranh giới: lịch đã hủy không tính là chồng giờ', () => {
  const overlap = hasOwnerOverlap(baseBookings, {
    owner: 'Nam',
    date: '2026-12-15',
    startTime: '14:00',
    endTime: '15:30',
  });
  assert.equal(overlap, false);
});

test('5. Từ chối: khung giờ bao trọn lịch cũ (khác giờ bắt đầu)', () => {
  const overlap = hasOwnerOverlap(baseBookings, {
    owner: 'Nam',
    date: '2026-12-14',
    startTime: '08:30',
    endTime: '10:30',
  });
  assert.equal(overlap, true);
});
