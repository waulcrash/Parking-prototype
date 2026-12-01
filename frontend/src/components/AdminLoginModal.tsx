import { useState } from 'react';
import { api } from '../api/client';

interface Props {
  onSuccess: () => void;
  onClose: () => void;
}

export function AdminLoginModal({ onSuccess, onClose }: Props) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.login({ login, password });
      if (res.success) onSuccess();
      else setError('Неверный логин или пароль');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка входа');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 380 }}>
        <h2>Вход администратора</h2>
        <form onSubmit={handleSubmit} className="form" noValidate>
          <label>
            Логин
            <input
              autoFocus
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              maxLength={50}
              autoComplete="username"
            />
          </label>
          <label>
            Пароль
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              maxLength={100}
              autoComplete="current-password"
            />
          </label>

          {error && <p style={{ color: 'var(--danger)', margin: 0 }}>{error}</p>}

          <div className="form-actions">
            <button
              type="submit"
              disabled={loading || !login || !password}
              className="primary"
              style={{ flex: 1 }}
            >
              {loading ? 'Проверяем...' : 'Войти'}
            </button>
            <button type="button" onClick={onClose}>Отмена</button>
          </div>
        </form>
      </div>
    </div>
  );
}