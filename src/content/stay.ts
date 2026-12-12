/**
 * ACCOMMODATION — hotel names as supplied for now. Exact names, addresses and maps
 * must be confirmed before the final guest launch. Any field left null is hidden.
 * Never add personal room allocations here — this page is public.
 */
export type Hotel = {
  id: string;
  name: string;
  city: string;
  photo: string | null;
  address: string | null;
  mapsUrl: string | null;
  checkIn: string | null;
  checkOut: string | null;
  hospitalityContact: { name?: string; phone: string } | null;
  transport: string | null;
  instructions: string | null;
};

export const stayIntro = {
  title: "Make Yourself at Home",
  intro:
    "We look forward to welcoming our loved ones to Vadodara. Accommodation coordination for the wedding celebrations will be managed by our hospitality and event team.",
  note: "Individual accommodation and arrival details will be communicated by our wedding coordination team closer to the celebrations.",
};

export const hotels: Hotel[] = [
  { id: "regenta", name: "Regenta Baroda", city: "Vadodara", photo: null, address: null, mapsUrl: null, checkIn: null, checkOut: null, hospitalityContact: null, transport: null, instructions: null },
  { id: "fun-and-fun", name: "Fun & Fun Baroda", city: "Vadodara", photo: null, address: null, mapsUrl: null, checkIn: null, checkOut: null, hospitalityContact: null, transport: null, instructions: null },
  { id: "lemon-tree", name: "Lemon Tree", city: "Vadodara", photo: null, address: null, mapsUrl: null, checkIn: null, checkOut: null, hospitalityContact: null, transport: null, instructions: null },
];
