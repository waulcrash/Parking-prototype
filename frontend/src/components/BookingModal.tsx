import { useState } from 'react';
import { api } from '../api/client';
import type { Spot, Ticket } from '../types/parking';

interface Props {
  spot: Spot;
  onClose: () => void;
  onBooked: (ticket: Ticket) => void;
}

const NAME_RE = /^[А-ЯЁа-яёA-Za-z][А-ЯЁа-яёA-Za-z\s\-']*$/;
const PHONE_RE = /^\+?[0-9]{10,15}$/;
const PLATE_RE = /^[A-ZА-Я]{1,3}[0-9]{3,4}[A-ZА-Я]{2,3}[0-9]{2,3}$/;

export function BookingModal({ spot, onClose, onBooked }: Props) {
  const [form, setForm] = useState({
    ownerName: '',
    phone: '',
    email: '',
    vehicleModel: '',
    licensePlate: '',
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const blur = (field: keyof typeof form) => () =>
    setTouched((t) => ({ ...t, [field]: true }));

  // Локальные ошибки
  const errors: Record<string, string | null> = {
    ownerName: !form.ownerName
      ? 'ФИО обязательно'
      : !NAME_RE.test(form.ownerName)
        ? 'Только буквы, пробел, дефис, апостроф'
        : form.ownerName.length < 2
          ? 'Минимум 2 символа'
          : null,
    phone: !form.phone
      ? 'Телефон обязателен'
      : !PHONE_RE.test(form.phone)
        ? '10–15 цифр, можно с + в начале'
        : null,
    email: form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
      ? 'Некорректный email'
      : null,
    licensePlate: !form.licensePlate
      ? 'Госномер обязателен'
      : !PLATE_RE.test(form.licensePlate)
        ? 'Формат: A123BC77'
        : null,
  };

  const isValid = Object.values(errors).every((e) => e === null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Помечаем все поля как touched, чтобы показать ошибки
    setTouched({ ownerName: true, phone: true, email: true, vehicleModel: true, licensePlate: true });
    if (!isValid) return;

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

  const showError = (field: keyof typeof form) =>
    touched[field] && errors[field] ? errors[field] : null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Место {spot.spotNumber}</h2>
        <p className="hint">Заполните данные для бронирования.</p>
        <form onSubmit={handleSubmit} className="form" noValidate>
          <label>
            ФИО *
            <input
              value={form.ownerName}
              onChange={update('ownerName')}
              onBlur={blur('ownerName')}
              placeholder="Иванов Иван Иванович"
              maxLength={100}
            />
            {showError('ownerName') && (
              <small style={{ color: 'var(--danger)' }}>{showError('ownerName')}</small>
            )}
          </label>

          <label>
            Телефон *
            <input
              value={form.phone}
              onChange={update('phone')}
              onBlur={blur('phone')}
              placeholder="+79991234567"
              maxLength={16}
              inputMode="tel"
            />
            {showError('phone') && (
              <small style={{ color: 'var(--danger)' }}>{showError('phone')}</small>
            )}
          </label>

          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={update('email')}
              onBlur={blur('email')}
              placeholder="ivan@example.com"
              maxLength={100}
            />
            {showError('email') && (
              <small style={{ color: 'var(--danger)' }}>{showError('email')}</small>
            )}
          </label>

          <label>
            Марка авто
            <input
              value={form.vehicleModel}
              onChange={update('vehicleModel')}
              placeholder="Toyota Camry"
              maxLength={100}
            />
          </label>

          <label>
            Госномер *
            <input
              value={form.licensePlate}
              onChange={update('licensePlate')}
              onBlur={blur('licensePlate')}
              placeholder="A123BC77"
              maxLength={12}
              style={{ textTransform: 'uppercase' }}
            />
            {showError('licensePlate') && (
              <small style={{ color: 'var(--danger)' }}>{showError('licensePlate')}</small>
            )}
          </label>

          {error && <p style={{ color: 'var(--danger)', margin: 0 }}>{error}</p>}

          <div className="form-actions">
            <button type="submit" disabled={loading || !isValid} className="primary" style={{ flex: 1 }}>
              {loading ? 'Бронируем...' : 'Забронировать'}
            </button>
            <button type="button" onClick={onClose}>Отмена</button>
          </div>
        </form>
      </div>
    </div>
  );
}