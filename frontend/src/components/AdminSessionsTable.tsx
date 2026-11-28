import { useEffect, useState } from 'react';
import { api } from '../api/client';
import type { ActiveSession, SessionResult } from '../types/parking';

interface Props {
  onClosed: (result: SessionResult) => void;
}

export function AdminSessionsTable({ onClosed }: Props) {
  const [sessions, setSessions] = useState<ActiveSession[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<number | null>(null);

  const load = () => {
    api.getActiveSessions().then(setSessions).catch((e) => setError(e.message));
  };

  useEffect(() => {
    load();
    const id = setInterval(load, 5000);
    return () => clearInterval(id);
  }, []);

  const handleForceClose = async (ticketCode: string, id: number) => {
    if (!confirm(`Закрыть сессию ${ticketCode}?`)) return;
    setLoadingId(id);
    setError(null);
    try {
      const result = await api.forceClose(ticketCode);
      onClosed(result);
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка');
    } finally {
      setLoadingId(null);
    }
  };

  if (error) return <p style={{ color: 'var(--danger)' }}>Ошибка: {error}</p>;
  if (sessions.length === 0) return <p className="hint">Активных сессий нет.</p>;

  return (
    <div className="table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Талон</th>
            <th>Место</th>
            <th>ФИО</th>
            <th>Телефон</th>
            <th>Авто</th>
            <th>Въезд</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((s) => (
            <tr key={s.id}>
              <td><code>{s.ticketCode}</code></td>
              <td>{s.spotNumber}</td>
              <td>{s.ownerName}</td>
              <td>{s.phone}</td>
              <td>{s.vehicleModel} <b>{s.licensePlate}</b></td>
              <td>{new Date(s.entryTime).toLocaleString()}</td>
              <td>
                <button
                  className="danger"
                  disabled={loadingId === s.id}
                  onClick={() => handleForceClose(s.ticketCode, s.id)}
                >
                  {loadingId === s.id ? '...' : 'Закрыть'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}