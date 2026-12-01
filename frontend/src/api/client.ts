import type {
    Spot,
    BookingRequest,
    Ticket,
    SessionResult,
    ActiveSession,
    LoginRequest,
    LoginResponse,
  } from '../types/parking';
  
  const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080';
  
  async function request<T>(path: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options?.headers ?? {}) },
      ...options,
    });
  
    if (!res.ok) {
      let message = `HTTP ${res.status}`;
      try {
        const body = await res.json();
        if (body?.error) message = body.error;
      } catch {
        // ignore
      }
      throw new Error(message);
    }
  
    if (res.status === 204) return undefined as T;
    return res.json() as Promise<T>;
  }
  
  export const api = {
    login: (body: LoginRequest) =>
      request<LoginResponse>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ login: body.login, password: body.password }),
      }),
  
    getSpots: () => request<Spot[]>('/api/spots'),
  
    book: (body: BookingRequest) =>
      request<Ticket>('/api/sessions', {
        method: 'POST',
        body: JSON.stringify(body),
      }),
  
    exit: (ticketCode: string) =>
      request<SessionResult>('/api/sessions/exit', {
        method: 'POST',
        body: JSON.stringify({ ticketCode }),
      }),
  
    getActiveSessions: () => request<ActiveSession[]>('/api/admin/sessions/active'),
  
    forceClose: (ticketCode: string) =>
      request<SessionResult>(
        `/api/admin/sessions/${encodeURIComponent(ticketCode)}/force-close`,
        { method: 'POST' }
      ),
  
    updateSpotStatus: (id: number, status: 'FREE' | 'MAINTENANCE') =>
      request<Spot>(`/api/admin/spots/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      }),
  };