import { practitioners } from "./data.js";
import { Practitioner } from "./types.js";

export const START_OF_DAY = 0;
export const END_OF_DAY = 180;

export function getAvailableSlots(
  practitioner: Practitioner,
  startOfDay = START_OF_DAY,
  endOfDay = END_OF_DAY
): { start: string; end: string }[] {
  const available: { start: string; end: string }[] = [];
  
  const busy = [...practitioner.busySlots].sort(
    (a, b) => a.start - b.start
  );
  
  let current = startOfDay;
  
  for (const slot of busy) {
    if (slot.start > current) {
      available.push({
        start: minutesToTime(current),
        end: minutesToTime(slot.start),
      });
    }
    current = Math.max(current, slot.end);
  }
  
  if (current < endOfDay) {
    available.push({
      start: minutesToTime(current),
      end: minutesToTime(endOfDay),
    });
  }
  
  return available;
}

export function getBusySlots(
  practitioner: Practitioner
): { start: string; end: string }[] {
  const busy = [...practitioner.busySlots].sort(
    (a, b) => a.start - b.start
  );

  const merged: { start: number; end: number }[] = [];

  for (const slot of busy) {
    const last = merged[merged.length - 1];
    if (!last || slot.start > last.end) {
      merged.push({ ...slot });
    } else {
      last.end = Math.max(last.end, slot.end);
    }
  }

  return merged.map((slot) => ({
    start: minutesToTime(slot.start),
    end: minutesToTime(slot.end),
  }));
}

export function book(
  practitioner: Practitioner,
  durationInMinutes: number
): { success: boolean; slot?: { start: string; end: string } } {
  const busy = [...practitioner.busySlots].sort(
    (a, b) => a.start - b.start
  );

  let current = START_OF_DAY;

  for (const slot of busy) {
    const freeDuration = slot.start - current;
    if (freeDuration >= durationInMinutes) {
      const start = current;
      const end = current + durationInMinutes;
      return {
        success: true,
        slot: {
          start: minutesToTime(start),
          end: minutesToTime(end),
        },
      };
    }
    current = Math.max(current, slot.end);
  }

  const remaining = END_OF_DAY - current;
  if (remaining >= durationInMinutes) {
    const start = current;
    const end = current + durationInMinutes;
    return {
      success: true,
      slot: {
        start: minutesToTime(start),
        end: minutesToTime(end),
      },
    };
  }

  return { success: false };
}

export function minutesToTime(min: number) {
  const hours = 9 + Math.floor(min / 60);
  const minutes = min % 60;
  return `${hours}:${minutes.toString().padStart(2, "0")}`;
}

for (const p of practitioners) {
  console.log(
    p.id,
    "\nbusy slots:",
    getBusySlots(p),
    "\navailable slots:",
    getAvailableSlots(p),
    "\n"
  );
}

console.log('book(practitioner1, 30):', book(practitioners[0], 30));
