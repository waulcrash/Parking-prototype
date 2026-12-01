import { useState } from 'react';
import { ParkingMap } from './components/ParkingMap';
import { BookingModal } from './components/BookingModal';
import { TicketView } from './components/TicketView';
import { ExitForm } from './components/ExitForm';
import { AdminSessionsTable } from './components/AdminSessionsTable';
import { AdminMap } from './components/AdminMap';
import { AdminLoginModal } from './components/AdminLoginModal';
import { useAdminAuth } from './hooks/useAdminAuth';
import type { Spot, Ticket, SessionResult } from './types/parking';
import './App.css';

type View = 'map' | 'ticket' | 'exit';

export default function App() {
  const { isAdmin, login, logout } = useAdminAuth();
  const [showLogin, setShowLogin] = useState(false);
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

  const handleAdminClick = () => {
    if (isAdmin) {
      logout();
      setClosed(null);
    } else {
      setShowLogin(true);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Автопарковка</h1>
        <button onClick={handleAdminClick} className={isAdmin ? 'danger' : ''}>
          {isAdmin ? 'Выйти из админа' : 'Войти как админ'}
        </button>
      </header>

      {!isAdmin && (
        <>
          <nav className="tabs">
            <button className={view === 'map' ? 'active' : ''} onClick={() => setView('map')}>
              Карта
            </button>
            <button className={view === 'exit' ? 'active' : ''} onClick={() => setView('exit')}>
              Выехать
            </button>
          </nav>

          {view === 'map' && (
            <>
              <p className="hint">Нажмите на свободное место, чтобы забронировать.</p>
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
        </>
      )}

      {isAdmin && (
        <>
          {closed && (
            <div className="banner">
              <span>
                Сессия <b>{closed.ticketCode}</b> закрыта. К оплате: <b>{closed.totalCost} ₽</b>
              </span>
              <button onClick={() => setClosed(null)}>Скрыть</button>
            </div>
          )}

          <h2>Активные сессии</h2>
          <AdminSessionsTable onClosed={setClosed} />

          <h2 style={{ marginTop: 28 }}>Карта мест</h2>
          <AdminMap />
        </>
      )}

      {showLogin && (
        <AdminLoginModal
          onSuccess={() => {
            login();
            setShowLogin(false);
          }}
          onClose={() => setShowLogin(false)}
        />
      )}
    </div>
  );
}