import { useState } from 'react';
import { api } from '../api/client';
import type { SessionResult } from '../types/parking';

interface Props {
  onDone: () => void;
}

export function ExitForm({ onDone }: Props) {
  const [code, setCode] = useState('');
  const [result, setResult] = useState<SessionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const r = await api.exit(code.trim().toUpperCase());
      setResult(r);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка');
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <div className="ticket">
        <h2>🚗 Выезд завершён</h2>
        <p><b>Талон:</b> {result.ticketCode}</p>
        <p><b>Место:</b> {result.spotNumber}</p>
        <p><b>Въезд:</b> {new Date(result.entryTime).toLocaleString()}</p>
        <p><b>Выезд:</b> {new Date(result.exitTime).toLocaleString()}</p>
        <p><b>Часов:</b> {result.hours}</p>
        <p style={{ fontSize: 24, fontWeight: 'bold', color: '#16a34a' }}>
          К оплате: {result.totalCost} ₽
        </p>
        <button onClick={onDone} className="primary">Готово</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 400 }}>
      <h2>Выезд с парковки</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Код талона
          <input
            required
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="P-XXXXX"
            style={{ textTransform: 'uppercase' }}
          />
        </label>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" disabled={loading} className="primary">
          {loading ? 'Проверяем...' : 'Выехать и оплатить'}
        </button>
      </form>
    </div>
  );
}