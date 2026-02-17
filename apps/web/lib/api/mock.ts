import { Booking, Guide, Transaction, User } from "@guidein/shared";

export const mockUsers: User[] = [
  {
    id: "user-1",
    name: "Administrator",
    email: "admin@guidein.local",
    role: "admin",
    status: "active",
    createdAt: "2026-01-01",
    lastLoginAt: "2026-02-10",
    emergencyContact: null,
  },
  {
    id: "user-2",
    name: "Raka Pratama",
    email: "raka@example.com",
    role: "customer",
    status: "pending",
    createdAt: "2026-02-01",
    lastLoginAt: null,
    emergencyContact: {
      name: "Budi Pratama",
      phone: "081234567890",
      relationship: "Father",
    },
  },
];

export const mockGuides: Guide[] = [
  {
    id: "guide-1",
    personName: "Silum",
    roles: ["porter", "guide"],
    status: "active",
    license: {
      authority: "APGI",
      validFrom: "2025-12-23",
      validUntil: "2030-12-23",
      licenseNumber: "5790-hu65-io04-oj79",
    },
    suspension: null,
  },
  {
    id: "crew-2",
    personName: "Putra",
    roles: ["guide"],
    status: "inactive",
    license: null,
    suspension: null,
  },
];

export const mockBookings: Booking[] = [
  {
    id: "BK-001",
    customerName: "Andi Pratama",
    date: "2026-02-12",
    status: "pending",
    total: 850000,
    category: "open_trip",
  },
  {
    id: "BK-002",
    customerName: "Siti Aisyah",
    date: "2026-02-10",
    status: "approved",
    total: 650000,
    category: "private_trip",
  },
];

export const mockTransactions: Transaction[] = [
  {
    id: "TRX-001",
    date: "2026-01-12",
    serviceType: "porter",
    vendorName: "Beban Mantap",
    items: [
      { label: "Porter Service (2 hari)", amount: 450000 },
      { label: "Extra Load", amount: 350000 },
    ],
    total: 800000,
    status: "paid",
  },
];
