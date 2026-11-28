import { useCallback, useEffect, useState } from 'react';
import { api } from '../api/client';
import { useSpotWebSocket } from '../hooks/useSpotWebSocket';
import type { Spot, SpotEvent } from '../types/parking';

interface Props {
  onSelectSpot?: (spot: Spot) => void;
}

export function ParkingMap({ onSelectSpot }: Props) {
  const [spots, setSpots] = useState<Spot[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.getSpots().then(setSpots).catch((e) => setError(e.message));
  }, []);

  const handleEvent = useCallback((event: SpotEvent) => {
    setSpots((prev) =>
      prev.map((s) =>
        s.id === event.id ? { ...s, status: event.status as Spot['status'] } : s
      )
    );
  }, []);

  useSpotWebSocket(handleEvent);

  if (error) return <p style={{ color: 'var(--danger)' }}>Ошибка: {error}</p>;

  return (
    <div className="parking-grid">
      {spots.map((spot) => (
        <button
          key={spot.id}
          className={`spot ${spot.status.toLowerCase()}`}
          onClick={() => onSelectSpot?.(spot)}
          aria-label={`Место ${spot.spotNumber}, статус ${spot.status}`}
        >
          {spot.spotNumber}
        </button>
      ))}
    </div>
  );
}