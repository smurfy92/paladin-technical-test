export type Slot = {
    start: number;
    end: number;
  };
  
export type Practitioner = {
    id: string;
    busySlots: Slot[];
  };