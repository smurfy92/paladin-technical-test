import { Practitioner } from "./types.js";


export const practitioners: Practitioner[] = [
  {
    id: "p1",
    busySlots: [
      { start: 0, end: 30 },
      { start: 75, end: 120 },
    ],
  },
  {
    id: "p2",
    busySlots: [
      { start: 0, end: 15 },
      { start: 30, end: 120 },
    ],
  },
]

