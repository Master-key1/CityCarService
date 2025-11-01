import { User, UserRole, Vehicle, Service, Garage, Booking, BookingStatus, Review } from './types';

export const USERS: User[] = [
  { id: 'u1', name: 'Rohan Sharma', email: 'rohan@example.com', role: UserRole.CUSTOMER },
  { id: 'u2', name: 'Priya Patel', email: 'priya@example.com', role: UserRole.CUSTOMER },
  { id: 'u3', name: 'Sanjay Singh', email: 'sanjay@example.com', role: UserRole.SERVICE_PROVIDER, garageId: 'g1' },
  { id: 'u4', name: 'Admin User', email: 'admin@example.com', role: UserRole.ADMIN },
  { id: 'u5', name: 'Vikram Kumar', email: 'vikram@example.com', role: UserRole.SERVICE_PROVIDER, garageId: 'g2' },
];

export const SERVICES: Service[] = [
  { id: 's1', name: 'General Check-up', description: 'A comprehensive check of all major car systems.', price: 2500 },
  { id: 's2', name: 'Oil Change', description: 'Engine oil and filter replacement.', price: 1200 },
  { id: 's3', name: 'Tire Rotation', description: 'Rotation of tires to ensure even wear.', price: 800 },
  { id: 's4', name: 'Brake Inspection', description: 'Full inspection of brake pads, rotors, and fluid.', price: 1500 },
  { id: 's5', name: 'AC Service', description: 'AC gas top-up and filter cleaning.', price: 2000 },
];

export const GARAGES: Garage[] = [
  {
    id: 'g1',
    name: 'Speedy Auto Works',
    location: { lat: 19.0760, lng: 72.8777, address: '123, Linking Road, Bandra, Mumbai' },
    services: ['s1', 's2', 's3'],
    rating: 4.5,
    gstin: '27ABCDE1234F1Z5',
  },
  {
    id: 'g2',
    name: 'Reliable Car Care',
    location: { lat: 12.9716, lng: 77.5946, address: '456, MG Road, Bengaluru' },
    services: ['s1', 's2', 's4', 's5'],
    rating: 4.8,
    gstin: '29FGHIJ5678K1Z4',
  },
  {
    id: 'g3',
    name: 'Delhi Drive Experts',
    location: { lat: 28.7041, lng: 77.1025, address: '789, Connaught Place, New Delhi' },
    services: ['s3', 's4', 's5'],
    rating: 4.2,
    gstin: '07LMNOP9012Q1Z3',
  },
];

export const VEHICLES: Vehicle[] = [
  { id: 'v1', userId: 'u1', make: 'Maruti Suzuki', model: 'Swift', year: 2021, licensePlate: 'MH12AB1234' },
  { id: 'v2', userId: 'u1', make: 'Honda', model: 'City', year: 2019, licensePlate: 'MH14CD5678' },
  { id: 'v3', userId: 'u2', make: 'Hyundai', model: 'Creta', year: 2022, licensePlate: 'KA01EF9012' },
];

export const BOOKINGS: Booking[] = [
  { id: 'b1', userId: 'u1', vehicleId: 'v1', serviceId: 's2', garageId: 'g1', date: '2023-10-15T10:00:00.000Z', status: BookingStatus.COMPLETED },
  { id: 'b2', userId: 'u1', vehicleId: 'v2', serviceId: 's1', garageId: 'g2', date: '2023-11-20T14:30:00.000Z', status: BookingStatus.COMPLETED },
  { id: 'b3', userId: 'u2', vehicleId: 'v3', serviceId: 's4', garageId: 'g2', date: '2024-01-05T09:00:00.000Z', status: BookingStatus.SCHEDULED },
];

export const REVIEWS: Review[] = [
    { id: 'r1', userId: 'u1', bookingId: 'b1', rating: 5, comment: 'Great and fast service!' },
    { id: 'r2', userId: 'u1', bookingId: 'b2', rating: 4, comment: 'Good work, but a bit pricey.' },
];
