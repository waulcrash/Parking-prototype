import { ParkingMap } from './components/ParkingMap';
import './App.css';

export default function App() {
  return (
    <div style={{ padding: 24, fontFamily: 'system-ui, sans-serif' }}>
      <h1>Парковка</h1>
      <ParkingMap />
    </div>
  );
}