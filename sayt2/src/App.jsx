import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';
import AboutPage from './pages/AboutPage';
import DetailsPage from './pages/DetailsPage';
import EditPage from './pages/EditPage';
import './App.css';


const API_URL = 'http://localhost:3000/tasks';

const App = () => {
  const [page, setPage] = useState('main');
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [filter, setFilter] = useState('Все');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error("Ошибка загрузки:", err));
  }, []);

  const addTask = (formData) => {

    const maxId = tasks.length > 0 
      ? Math.max(...tasks.map(t => isNaN(Number(t.id)) ? 0 : Number(t.id))) 
      : 0;
    
    const nextId = maxId + 1;

    const newTask = {
      id: String(nextId),
      title: formData.name,
      description: formData.desc,
      status: false,
      priority: formData.priority.toLowerCase()
    };

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTask)
    })
    .then(res => res.json())
    .then(savedTask => setTasks([...tasks, savedTask]))
    .catch(err => console.error("Ошибка:", err));
  };

  const deleteTask = (id) => {
    fetch(API_URL + '/' + id, { method: 'DELETE' })
    .then(() => {
      setTasks(tasks.filter(t => t.id !== id));
      setPage('main');
    })
    .catch(err => console.error("Ошибка:", err));
  };

  const updateTask = (updated) => {
    fetch(API_URL + '/' + updated.id, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updated)
    })
    .then(res => res.json())
    .then(data => {
      setTasks(tasks.map(t => t.id === data.id ? data : t));
      setPage('main');
    })
    .catch(err => console.error("Ошибка:", err));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Все') return true;
    if (filter === 'Активные') return task.status === false;
    if (filter === 'Выполненные') return task.status === true;
    return true;
  });

  return (
    <div style={{ width: '100vw', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
      <Navbar currentPage={page} setPage={setPage} />

      <div className="container" style={{ padding: '20px 8%' }}>
        {page === 'main' && (
          <>
            <h1 className="blue-title">Задачи</h1>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
              <div style={{ position: 'relative' }}>
                <div onClick={() => setIsFilterOpen(!isFilterOpen)} style={{ border: '1px solid #000', borderRadius: '20px', padding: '5px 20px', cursor: 'pointer', backgroundColor: '#fff' }}>
                  {filter} <span>▼</span>
                </div>
                {isFilterOpen && (
                  <div style={{ position: 'absolute', top: '110%', right: 0, background: '#fff', border: '1px solid #000', borderRadius: '5px', zIndex: 100, width: '150px' }}>
                    {['Все', 'Активные', 'Выполненные'].map(item => (
                      <div key={item} onClick={() => { setFilter(item); setIsFilterOpen(false); }} style={{ padding: '10px', cursor: 'pointer', borderBottom: '1px solid #eee', textAlign: 'center' }}>
                        {item}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <h2 className="blue-title">Список задач</h2>
            <div className="task-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '25px', marginBottom: '60px' }}>
              {filteredTasks.map((task, idx) => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  index={idx}
                  onOpen={(t) => { setSelectedTask(t); setPage('details'); }}
                  onEdit={(t) => { setSelectedTask(t); setPage('edit'); }}
                  onDelete={deleteTask}
                />
              ))}
            </div>
            <TaskForm onCreate={addTask} />
          </>
        )}

        {page === 'about' && <AboutPage onGoToTasks={() => setPage('main')} />}
        
        {page === 'details' && selectedTask && (
          <DetailsPage task={selectedTask} onBack={() => setPage('main')} />
        )}

        {page === 'edit' && selectedTask && (
          <EditPage 
            task={selectedTask} 
            onBack={() => setPage('main')} 
            onSave={updateTask} 
            onDelete={deleteTask} 
          />
        )}
      </div>
    </div>
  );
};

export default App;