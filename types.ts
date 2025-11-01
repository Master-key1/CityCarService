export enum UserRole {
  CUSTOMER = 'customer',
  SERVICE_PROVIDER = 'service_provider',
  ADMIN = 'admin',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  garageId?: string; // For service providers
}

export interface Vehicle {
  id: string;
  userId: string;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface Location {
  lat: number;
  lng: number;
  address: string;
}

export interface Garage {
  id: string;
  name: string;
  location: Location;
  services: string[]; // array of service IDs
  rating: number;
  gstin?: string;
}

export enum BookingStatus {
  SCHEDULED = 'Scheduled',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled',
}

export interface Booking {
  id: string;
  userId: string;
  vehicleId: string;
  serviceId: string;
  garageId: string;
  date: string; // ISO string
  status: BookingStatus;
}

export interface Review {
  id: string;
  userId: string;
  bookingId: string;
  rating: number; // 1-5
  comment: string;
}

export type CustomerView = 'dashboard' | 'book' | 'history' | 'map' | 'vehicles';
export type AdminView = 'dashboard' | 'bookings' | 'users' | 'garages';
export type ServiceProviderView = 'dashboard' | 'bookings' | 'profile';
