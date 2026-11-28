import { useState } from 'react';
import type { Ticket } from '../types/parking';

interface Props {
  ticket: Ticket;
  onDone: () => void;
}

export function TicketView({ ticket, onDone }: Props) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(ticket.ticketCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="ticket">
      <h2>✅ Место забронировано</h2>
      <p style={{ color: '#64748b' }}>
        Сохраните код талона — он понадобится при выезде.
      </p>

      <div className="ticket-code">{ticket.ticketCode}</div>

      <button onClick={copy} className="primary">
        {copied ? 'Скопировано!' : 'Скопировать код'}
      </button>

      <ul style={{ textAlign: 'left', marginTop: 16, color: '#334155' }}>
        <li><b>Место:</b> {ticket.spotNumber}</li>
        <li><b>Владелец:</b> {ticket.ownerName}</li>
        <li><b>Госномер:</b> {ticket.licensePlate}</li>
        <li><b>Въезд:</b> {new Date(ticket.entryTime).toLocaleString()}</li>
      </ul>

      <button onClick={onDone} style={{ marginTop: 16 }}>На карту</button>
    </div>
  );
}