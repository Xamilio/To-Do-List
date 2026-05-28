import { LayoutDashboard } from 'lucide-react';
import Board from './components/Board';

export default function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>
          <LayoutDashboard size={28} color="var(--primary)" />
          Kanban Board
        </h1>
      </header>
      <Board />
    </div>
  );
}
