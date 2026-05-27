export interface FarmerItem {
  id: number;
  name: string;
  lat: number;
  lng: number;
  status: "VERIFIED" | "PENDING" | "FLAGGED";
  updatedAt: string;
}

export const mockFarmers: FarmerItem[] = [
  {
    id: 1,
    name: "Aminu Bello",
    lat: 7.3775,
    lng: 3.947,
    status: "VERIFIED",
    updatedAt: "2026-05-28T10:00:00Z",
  },
  {
    id: 2,
    name: "Chioma Okafor",
    lat: 6.5244,
    lng: 3.3792,
    status: "PENDING",
    updatedAt: "2026-05-27T15:24:00Z",
  },
  {
    id: 3,
    name: "Samuel Adeyemi",
    lat: 9.0765,
    lng: 7.3986,
    status: "FLAGGED",
    updatedAt: "2026-05-26T08:12:00Z",
  },
  {
    id: 4,
    name: "Hauwa Sani",
    lat: 11.9668,
    lng: 8.4892,
    status: "VERIFIED",
    updatedAt: "2026-05-24T19:45:00Z",
  },
  {
    id: 5,
    name: "Emeka Nwosu",
    lat: 10.3157,
    lng: 7.1558,
    status: "PENDING",
    updatedAt: "2026-05-25T13:30:00Z",
  },
  {
    id: 6,
    name: "Emeka Nwosu",
    lat: 10.3157,
    lng: 7.1558,
    status: "PENDING",
    updatedAt: "2026-05-25T13:30:00Z",
  },
  {
    id: 7,
    name: "Emeka Nwosu",
    lat: 10.3157,
    lng: 7.1558,
    status: "PENDING",
    updatedAt: "2026-05-25T13:30:00Z",
  },
  {
    id: 8,
    name: "Emeka Nwosu",
    lat: 10.3157,
    lng: 7.1558,
    status: "PENDING",
    updatedAt: "2026-05-25T13:30:00Z",
  },
  {
    id: 9,
    name: "Emeka Nwosu",
    lat: 10.3157,
    lng: 7.1558,
    status: "PENDING",
    updatedAt: "2026-05-25T13:30:00Z",
  },
  {
    id: 10,
    name: "Emeka Nwosu",
    lat: 10.3157,
    lng: 7.1558,
    status: "PENDING",
    updatedAt: "2026-05-25T13:30:00Z",
  },

];
