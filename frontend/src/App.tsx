import { useState } from 'react';
import { ParkingMap } from './components/ParkingMap';
import { BookingModal } from './components/BookingModal';
import { TicketView } from './components/TicketView';
import { ExitForm } from './components/ExitForm';
import type { Spot, Ticket } from './types/parking';
import './App.css';

type View = 'map' | 'ticket' | 'exit';

export default function App() {
  const [view, setView] = useState<View>('map');
  const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null);
  const [ticket, setTicket] = useState<Ticket | null>(null);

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
    <div style={{ padding: 24, fontFamily: 'system-ui, sans-serif', maxWidth: 1000, margin: '0 auto' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h1 style={{ margin: 0 }}>🅿️ Автопарковка</h1>
        <nav style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => setView('map')} className={view === 'map' ? 'active' : ''}>
            Карта
          </button>
          <button onClick={() => setView('exit')} className={view === 'exit' ? 'active' : ''}>
            Выехать
          </button>
        </nav>
      </header>

      {view === 'map' && (
        <>
          <p style={{ color: '#64748b' }}>
            Нажмите на свободное (зелёное) место, чтобы забронировать.
          </p>
          <ParkingMap onSelectSpot={handleSelectSpot} />
        </>
      )}

      {view === 'ticket' && ticket && (
        <TicketView
          ticket={ticket}
          onDone={() => {
            setTicket(null);
            setView('map');
          }}
        />
      )}

      {view === 'exit' && <ExitForm onDone={() => setView('map')} />}

      {selectedSpot && (
        <BookingModal
          spot={selectedSpot}
          onClose={() => setSelectedSpot(null)}
          onBooked={handleBooked}
        />
      )}
    </div>
  );
}