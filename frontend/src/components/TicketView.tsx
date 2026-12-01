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
      <h2>Место забронировано</h2>
      <p className="hint" style={{ marginBottom: 0 }}>
        Сохраните код талона — он понадобится при выезде.
      </p>

      <div className="ticket-code">{ticket.ticketCode}</div>

      <button onClick={copy} className="primary">
        {copied ? 'Скопировано' : 'Скопировать код'}
      </button>

      <ul className="ticket-list">
        <li><span>Место</span><span>{ticket.spotNumber}</span></li>
        <li><span>Владелец</span><span>{ticket.ownerName}</span></li>
        <li><span>Госномер</span><span>{ticket.licensePlate}</span></li>
        <li><span>Въезд</span><span>{new Date(ticket.entryTime).toLocaleString()}</span></li>
      </ul>

      <button onClick={onDone} style={{ marginTop: 20 }}>На карту</button>
    </div>
  );
}