import { useState } from 'react';
import { ParkingMap } from './components/ParkingMap';
import { BookingModal } from './components/BookingModal';
import { TicketView } from './components/TicketView';
import { ExitForm } from './components/ExitForm';
import { AdminSessionsTable } from './components/AdminSessionsTable';
import { AdminMap } from './components/AdminMap';
import type { Spot, Ticket, SessionResult } from './types/parking';
import './App.css';

type Mode = 'user' | 'admin';
type View = 'map' | 'ticket' | 'exit';

export default function App() {
  const [mode, setMode] = useState<Mode>('user');
  const [view, setView] = useState<View>('map');
  const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null);
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [closed, setClosed] = useState<SessionResult | null>(null);

  const handleSelectSpot = (spot: Spot) => {
    if (spot.status !== 'FREE') return;
    setSelectedSpot(spot);
  };

  const handleBooked = (t: Ticket) => {
    setTicket(t);
    setSelectedSpot(null);
    setView('ticket');
  };

  return (
    <div style={{ padding: 24, fontFamily: 'system-ui, sans-serif', maxWidth: 1100, margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h1 style={{ margin: 0 }}>🅿️ Автопарковка</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className={mode === 'user' ? 'active' : ''} onClick={() => setMode('user')}>
            Пользователь
          </button>
          <button className={mode === 'admin' ? 'active' : ''} onClick={() => setMode('admin')}>
            Админ
          </button>
        </div>
      </header>

      {mode === 'user' && (
        <>
          <nav style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <button className={view === 'map' ? 'active' : ''} onClick={() => setView('map')}>Карта</button>
            <button className={view === 'exit' ? 'active' : ''} onClick={() => setView('exit')}>Выехать</button>
          </nav>

          {view === 'map' && (
            <>
              <p style={{ color: '#64748b' }}>Нажмите на свободное (зелёное) место, чтобы забронировать.</p>
              <ParkingMap onSelectSpot={handleSelectSpot} />
            </>
          )}

          {view === 'ticket' && ticket && (
            <TicketView ticket={ticket} onDone={() => { setTicket(null); setView('map'); }} />
          )}

          {view === 'exit' && <ExitForm onDone={() => setView('map')} />}

          {selectedSpot && (
            <BookingModal
              spot={selectedSpot}
              onClose={() => setSelectedSpot(null)}
              onBooked={handleBooked}
            />
          )}
        </>
      )}

      {mode === 'admin' && (
        <>
          {closed && (
            <div style={{ background: '#dcfce7', padding: 12, borderRadius: 8, marginBottom: 16 }}>
              ✅ Сессия {closed.ticketCode} закрыта. К оплате: <b>{closed.totalCost} ₽</b>
              <button style={{ marginLeft: 12 }} onClick={() => setClosed(null)}>Скрыть</button>
            </div>
          )}

          <h2>Активные сессии</h2>
          <AdminSessionsTable onClosed={setClosed} />

          <h2 style={{ marginTop: 32 }}>Карта мест</h2>
          <AdminMap />
        </>
      )}
    </div>
  );
}