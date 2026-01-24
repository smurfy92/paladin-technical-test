import { practitioners } from '../data.js';
import {
  book,
  END_OF_DAY,
  getAvailableSlots,
  getBusySlots,
  minutesToTime,
  START_OF_DAY,
} from '../index.js';

describe('scheduling functions', () => {
  it('converts minutes to time correctly', () => {
    expect(minutesToTime(0)).toBe('9:00');
    expect(minutesToTime(30)).toBe('9:30');
    expect(minutesToTime(60)).toBe('10:00');
    expect(minutesToTime(135)).toBe('11:15');
  });

  it('computes busy slots for practitioner 1', () => {
    const p1 = practitioners[0];
    const busy = getBusySlots(p1);
    expect(busy).toEqual([
      { start: '9:00', end: '9:30' },
      { start: '10:15', end: '11:00' },
    ]);
  });

  it('computes available slots for practitioner 1', () => {
    const p1 = practitioners[0];
    const available = getAvailableSlots(p1, START_OF_DAY, END_OF_DAY);
    expect(available).toEqual([
      { start: '9:30', end: '10:15' },
      { start: '11:00', end: '12:00' },
    ]);
  });

  it('books the earliest possible 30-minute slot for practitioner 1', () => {
    const p1 = practitioners[0];
    const result = book(p1, 30);
    expect(result.success).toBe(true);
    expect(result.slot).toEqual({ start: '9:30', end: '10:00' });
  });

  it('returns failure when no slot fits within the day', () => {
    const p1 = practitioners[0];
    const longDuration = END_OF_DAY - START_OF_DAY + 1;
    const result = book(p1, longDuration);
    expect(result.success).toBe(false);
  });
});

