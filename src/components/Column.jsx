import { useState } from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import { Plus } from 'lucide-react';
import { useBoardStore } from '../store/boardStore';
import TaskCard from './TaskCard';

export default function Column({ column, tasks }) {
  const addTask = useBoardStore((state) => state.addTask);
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const { setNodeRef } = useDroppable({
    id: column.id,
    data: {
      type: 'Column',
      column,
    },
  });

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      addTask(column.id, newTaskTitle.trim());
      setNewTaskTitle('');
      setIsAdding(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAddTask();
    if (e.key === 'Escape') setIsAdding(false);
  };

  return (
    <div className="column">
      <div className="column-header">
        <span>
          {column.title}
          <span className="task-count">{tasks.length}</span>
        </span>
      </div>

      <div className="column-body" ref={setNodeRef}>
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>
      </div>

      {isAdding ? (
        <div className="add-task-form">
          <textarea
            autoFocus
            className="add-task-input"
            rows={2}
            placeholder="Введите название..."
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <div className="add-task-actions">
            <button className="btn-primary" onClick={handleAddTask}>
              Добавить
            </button>
            <button className="btn-secondary" onClick={() => setIsAdding(false)}>
              Отмена
            </button>
          </div>
        </div>
      ) : (
        <button className="add-task-btn" onClick={() => setIsAdding(true)}>
          <Plus size={16} /> Добавить карточку
        </button>
      )}
    </div>
  );
}
