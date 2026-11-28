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

  const sessionForSpot = (spotId: number) =>
    sessions.find((s) => s.spotNumber === spots.find((sp) => sp.id === spotId)?.spotNumber);

  if (error) return <p style={{ color: 'red' }}>Ошибка: {error}</p>;

  return (
    <div>
      <p style={{ color: '#64748b', fontSize: 14 }}>
        Клик по <b>свободному</b> месту — блокировка. Клик по <b>занятому</b> — детали сессии.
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
            <p>Статус: <b>{selected.status}</b></p>

            {selected.status === 'OCCUPIED' && (() => {
              const s = sessionForSpot(selected.id);
              if (!s) return <p>Сессия не найдена (обновите).</p>;
              return (
                <div>
                  <p><b>Талон:</b> {s.ticketCode}</p>
                  <p><b>ФИО:</b> {s.ownerName}</p>
                  <p><b>Телефон:</b> {s.phone}</p>
                  <p><b>Авто:</b> {s.vehicleModel} ({s.licensePlate})</p>
                  <p><b>Въезд:</b> {new Date(s.entryTime).toLocaleString()}</p>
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
                </div>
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

            <div style={{ marginTop: 12 }}>
              <button onClick={() => setSelected(null)}>Закрыть</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}