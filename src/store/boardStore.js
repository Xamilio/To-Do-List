import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const generateId = () => Math.random().toString(36).substr(2, 9);

export const useBoardStore = create(
  persist(
    (set) => ({
      users: [
        { id: 'u1', name: 'Alex', color: '#f87171' },
        { id: 'u2', name: 'Maria', color: '#60a5fa' },
        { id: 'u3', name: 'John', color: '#34d399' }
      ],
      columns: [
        { id: 'todo', title: 'To Do' },
        { id: 'in-progress', title: 'In Progress' },
        { id: 'done', title: 'Done' }
      ],
      tasks: [],

      addTask: (columnId, title) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: generateId(),
              columnId,
              title,
              createdAt: Date.now(),
              assigneeId: null
            }
          ]
        })),

      deleteTask: (taskId) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== taskId)
        })),

      updateTask: (taskId, updates) =>
        set((state) => ({
          tasks: state.tasks.map((task) => 
            task.id === taskId ? { ...task, ...updates } : task
          )
        })),

      setAssigneeByName: (taskId, name) =>
        set((state) => {
          if (!name || name.trim() === '') {
             return {
               tasks: state.tasks.map(t => t.id === taskId ? { ...t, assigneeId: null } : t)
             };
          }
          
          let user = state.users.find(u => u.name.toLowerCase() === name.trim().toLowerCase());
          let newUsers = state.users;
          
          if (!user) {
            const colors = ['#f87171', '#60a5fa', '#34d399', '#fbbf24', '#a78bfa', '#ec4899'];
            user = {
              id: generateId(),
              name: name.trim(),
              color: colors[state.users.length % colors.length]
            };
            newUsers = [...state.users, user];
          }
          
          return {
             users: newUsers,
             tasks: state.tasks.map(t => t.id === taskId ? { ...t, assigneeId: user.id } : t)
          };
        }),

      setTasks: (tasks) => set({ tasks }),
    }),
    {
      name: 'kanban-storage'
    }
  )
);
