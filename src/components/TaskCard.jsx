import { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Trash2, UserPlus } from 'lucide-react';
import { useBoardStore } from '../store/boardStore';

export default function TaskCard({ task }) {
  const { deleteTask, updateTask, setAssigneeByName, users } = useBoardStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const [isEditingAssignee, setIsEditingAssignee] = useState(false);
  const [assigneeNameInput, setAssigneeNameInput] = useState('');

  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: 'Task',
      task,
    },
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  const date = new Date(task.createdAt).toLocaleDateString('ru-RU', {
    month: 'short',
    day: 'numeric',
  });

  const handleSave = () => {
    if (editTitle.trim()) {
      updateTask(task.id, { title: editTitle.trim() });
    } else {
      setEditTitle(task.title);
    }
    setIsEditing(false);
  };

  const cycleAssignee = (e) => {
    e.stopPropagation();
    const currentIndex = users.findIndex((u) => u.id === task.assigneeId);
    const nextIndex = currentIndex + 1;
    if (nextIndex < users.length) {
      updateTask(task.id, { assigneeId: users[nextIndex].id });
    } else {
      updateTask(task.id, { assigneeId: null });
    }
  };

  const handleAssigneeContextMenu = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsEditingAssignee(true);
    setAssigneeNameInput(assignee ? assignee.name : '');
  };

  const handleAssigneeSave = () => {
    setAssigneeByName(task.id, assigneeNameInput);
    setIsEditingAssignee(false);
  };

  const assignee = users.find((u) => u.id === task.assigneeId);

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`task-card ${isDragging ? 'is-dragging' : ''}`}
    >
      <div className="task-card-header">
        {isEditing ? (
          <textarea
            className="edit-task-input"
            value={editTitle}
            autoFocus
            rows={3}
            onPointerDown={(e) => e.stopPropagation()}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSave();
              }
            }}
          />
        ) : (
          <span 
            className="task-card-title" 
            onDoubleClick={(e) => {
              e.stopPropagation();
              setIsEditing(true);
            }}
          >
            {task.title}
          </span>
        )}
        
        <button
          className="task-card-delete"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => deleteTask(task.id)}
        >
          <Trash2 size={14} />
        </button>
      </div>
      <div className="task-card-footer">
        <span className="task-date">{date}</span>
        
        {isEditingAssignee ? (
          <input
            className="assignee-input"
            autoFocus
            value={assigneeNameInput}
            onChange={(e) => setAssigneeNameInput(e.target.value)}
            onBlur={handleAssigneeSave}
            onPointerDown={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAssigneeSave();
              if (e.key === 'Escape') setIsEditingAssignee(false);
            }}
            placeholder="Имя..."
          />
        ) : (
          <div 
            className="assignee-avatar" 
            onPointerDown={(e) => e.stopPropagation()} 
            onClick={cycleAssignee}
            onContextMenu={handleAssigneeContextMenu}
            title={assignee ? `${assignee.name} (ПКМ чтобы изменить)` : 'ПКМ чтобы назначить'}
            style={assignee ? { backgroundColor: assignee.color, borderColor: assignee.color, color: '#fff' } : {}}
          >
            {assignee ? (
              assignee.name.charAt(0).toUpperCase()
            ) : (
              <UserPlus size={12} color="var(--text-muted)" />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
