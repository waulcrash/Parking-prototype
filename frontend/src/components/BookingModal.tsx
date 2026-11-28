import { useState } from 'react';
import { api } from '../api/client';
import type { Spot, Ticket } from '../types/parking';

interface Props {
  spot: Spot;
  onClose: () => void;
  onBooked: (ticket: Ticket) => void;
}

export function BookingModal({ spot, onClose, onBooked }: Props) {
  const [form, setForm] = useState({
    ownerName: '',
    phone: '',
    email: '',
    vehicleModel: '',
    licensePlate: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const ticket = await api.book({ spotId: spot.id, ...form });
      onBooked(ticket);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка бронирования');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Бронирование места {spot.spotNumber}</h2>
        <form onSubmit={handleSubmit} className="form">
          <label>
            ФИО *
            <input required value={form.ownerName} onChange={update('ownerName')} />
          </label>
          <label>
            Телефон *
            <input required value={form.phone} onChange={update('phone')} placeholder="+7..." />
          </label>
          <label>
            Email
            <input type="email" value={form.email} onChange={update('email')} />
          </label>
          <label>
            Марка авто
            <input value={form.vehicleModel} onChange={update('vehicleModel')} />
          </label>
          <label>
            Госномер *
            <input required value={form.licensePlate} onChange={update('licensePlate')} placeholder="A123BC77" />
          </label>

          {error && <p style={{ color: 'red' }}>{error}</p>}

          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button type="submit" disabled={loading} className="primary">
              {loading ? 'Бронируем...' : 'Забронировать'}
            </button>
            <button type="button" onClick={onClose}>Отмена</button>
          </div>
        </form>
      </div>
    </div>
  );
}