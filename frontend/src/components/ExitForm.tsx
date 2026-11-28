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
        <h2>Выезд завершён</h2>
        <ul className="ticket-list">
          <li><span>Талон</span><span><code>{result.ticketCode}</code></span></li>
          <li><span>Место</span><span>{result.spotNumber}</span></li>
          <li><span>Въезд</span><span>{new Date(result.entryTime).toLocaleString()}</span></li>
          <li><span>Выезд</span><span>{new Date(result.exitTime).toLocaleString()}</span></li>
          <li><span>Часов</span><span>{result.hours}</span></li>
        </ul>
        <p className="total-cost">К оплате: {result.totalCost} ₽</p>
        <button onClick={onDone} className="primary">Готово</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 400 }}>
      <h2>Выезд с парковки</h2>
      <p className="hint">Введите код талона, полученный при бронировании.</p>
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
        {error && <p style={{ color: 'var(--danger)', margin: 0 }}>{error}</p>}
        <button type="submit" disabled={loading} className="primary">
          {loading ? 'Проверяем...' : 'Выехать и оплатить'}
        </button>
      </form>
    </div>
  );
}