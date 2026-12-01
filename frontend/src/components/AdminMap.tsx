import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client';
import { useSpotWebSocket } from '../hooks/useSpotWebSocket';
import type { Spot, SpotEvent, ActiveSession } from '../types/parking';

export function AdminMap() {
  const [spots, setSpots] = useState<Spot[]>([]);
  const [sessions, setSessions] = useState<ActiveSession[]>([]);
  const [selected, setSelected] = useState<Spot | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadSpots = () => api.getSpots().then(setSpots).catch((e) => setError(e.message));
  const loadSessions = () => api.getActiveSessions().then(setSessions).catch(() => {});

  useEffect(() => {
    loadSpots();
    loadSessions();
  }, []);

  const handleEvent = useCallback((event: SpotEvent) => {
    setSpots((prev) =>
      prev.map((s) => (s.id === event.id ? { ...s, status: event.status as Spot['status'] } : s))
    );
    loadSessions();
  }, []);

  useSpotWebSocket(handleEvent);

  const toggleStatus = async (spot: Spot) => {
    const newStatus = spot.status === 'MAINTENANCE' ? 'FREE' : 'MAINTENANCE';
    try {
      await api.updateSpotStatus(spot.id, newStatus);
      setSelected(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка');
    }
  };

  const sessionForSpot = (spot: Spot) =>
    sessions.find((s) => s.spotNumber === spot.spotNumber);

  if (error) return <p style={{ color: 'var(--danger)' }}>Ошибка: {error}</p>;

  return (
    <div>
      <p className="hint">
        Клик по свободному месту — блокировка. Клик по занятому — детали сессии.
      </p>
      <div className="parking-grid">
        {spots.map((spot) => (
          <button
            key={spot.id}
            className={`spot ${spot.status.toLowerCase()}`}
            onClick={() => setSelected(spot)}
          >
            {spot.spotNumber}
          </button>
        ))}
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Место {selected.spotNumber}</h3>
            <p className="hint">Статус: <b>{selected.status}</b></p>

            {selected.status === 'OCCUPIED' && (() => {
              const s = sessionForSpot(selected);
              if (!s) return <p className="hint">Сессия не найдена (обновите).</p>;
              return (
                <ul className="ticket-list">
                  <li><span>Талон</span><span><code>{s.ticketCode}</code></span></li>
                  <li><span>ФИО</span><span>{s.ownerName}</span></li>
                  <li><span>Телефон</span><span>{s.phone}</span></li>
                  <li><span>Авто</span><span>{s.vehicleModel} {s.licensePlate}</span></li>
                  <li><span>Въезд</span><span>{new Date(s.entryTime).toLocaleString()}</span></li>
                </ul>
              );
            })()}

            <div className="form-actions" style={{ marginTop: 16 }}>
              {selected.status === 'OCCUPIED' && (() => {
                const s = sessionForSpot(selected);
                if (!s) return null;
                return (
                  <button
                    className="danger"
                    onClick={async () => {
                      if (!confirm(`Закрыть сессию ${s.ticketCode}?`)) return;
                      try {
                        await api.forceClose(s.ticketCode);
                        setSelected(null);
                      } catch (e) {
                        setError(e instanceof Error ? e.message : 'Ошибка');
                      }
                    }}
                  >
                    Принудительно закрыть
                  </button>
                );
              })()}

              {selected.status === 'FREE' && (
                <button className="danger" onClick={() => toggleStatus(selected)}>
                  Заблокировать (ремонт)
                </button>
              )}

              {selected.status === 'MAINTENANCE' && (
                <button className="primary" onClick={() => toggleStatus(selected)}>
                  Разблокировать
                </button>
              )}

              <button onClick={() => setSelected(null)}>Закрыть</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}