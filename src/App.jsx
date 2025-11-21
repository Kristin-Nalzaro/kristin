import React, { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);

  // Fetch tasks initially
  useEffect(() => {
    fetchTasks();

    // Subscribe to realtime changes
    const channel = supabase
      .channel('tasks-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tasks' },
        (payload) => {
          console.log('Realtime change:', payload);

          if (payload.eventType === 'INSERT') {
            setTasks((prev) => [...prev, payload.new]);
          }
          if (payload.eventType === 'UPDATE') {
            setTasks((prev) =>
              prev.map((t) => (t.id === payload.new.id ? payload.new : t))
            );
          }
          if (payload.eventType === 'DELETE') {
            setTasks((prev) => prev.filter((t) => t.id !== payload.old.id));
          }
        }
      )
      .subscribe();

    // Cleanup subscription
    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchTasks = async () => {
    const { data, error } = await supabase.from('tasks').select();
    if (error) console.error(error);
    else setTasks(data);
  };

  const addTask = async (task) => {
    await supabase.from('tasks').insert([task]);
    // No need to manually update state — realtime will handle it
  };

  const updateTask = async (id, updatedTask) => {
    await supabase.from('tasks').update(updatedTask).eq('id', id);
  };

  const deleteTask = async (id) => {
    await supabase.from('tasks').delete().eq('id', id);
  };

  return (
    <div className="container">
      <h1>Task Manager CRUD </h1>
      <TaskForm onAdd={addTask} />
      <TaskList tasks={tasks} onUpdate={updateTask} onDelete={deleteTask} />
    </div>
  );
}

export default App;