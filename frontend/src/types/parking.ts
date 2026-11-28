export interface Spot {
    id: number;
    spotNumber: string;
    status: 'FREE' | 'OCCUPIED' | 'MAINTENANCE';
  }
  
  export interface SpotEvent {
    id: number;
    spotNumber: string;
    status: string;
    eventType: 'BOOKED' | 'RELEASED' | 'MAINTENANCE';
  }
  
  export interface BookingRequest {
    spotId: number;
    ownerName: string;
    phone: string;
    email?: string;
    vehicleModel?: string;
    licensePlate: string;
  }
  
  export interface Ticket {
    ticketCode: string;
    spotNumber: string;
    entryTime: string;
    ownerName: string;
    licensePlate: string;
  }
  
  export interface SessionResult {
    ticketCode: string;
    spotNumber: string;
    entryTime: string;
    exitTime: string;
    hours: number;
    totalCost: number;
  }
  
  export interface ActiveSession {
    id: number;
    ticketCode: string;
    spotNumber: string;
    ownerName: string;
    phone: string;
    email?: string;
    vehicleModel?: string;
    licensePlate: string;
    entryTime: string;
  }

  export interface LoginRequest {
    login: string;
    password: string;
  }
  
  export interface LoginResponse {
    login: string;
    role: string;
    success: boolean;
  }