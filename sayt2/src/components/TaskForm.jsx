import React, { useState } from 'react';

const TaskForm = ({ onCreate }) => {

  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState('');
  const [errors, setErrors] = useState({ name: false, desc: false, priority: false });


  const handleCreate = () => {
    const newErrors = {
      name: !name.trim(),
      desc: !desc.trim(),
      priority: !priority
    };

    setErrors(newErrors);


    if (!newErrors.name && !newErrors.desc && !newErrors.priority) {
      onCreate({
        id: Date.now(),
        name,
        desc,
        priority
      });
      setName('');
      setDesc('');
      setPriority('');
    }
  };

  return (
    <div className="form-wrapper" style={{ marginTop: '50px' }}>
      <h2 className="blue-title" style={{ color: '#1a73e8', marginBottom: '20px' }}>Форма добавления</h2>
      
      <div className="form-row">

        <div className="input-group">
          <input 
            className="input-oval" 
            placeholder="Название" 
            value={name} 
            onChange={e => setName(e.target.value)} 
          />
          {errors.name && <div className="error-msg">*Укажите название</div>}
        </div>


        <div className="input-group">
          <input 
            className="input-oval" 
            placeholder="Описание" 
            value={desc} 
            onChange={e => setDesc(e.target.value)} 
          />
          {errors.desc && <div className="error-msg">*Укажите описание</div>}
        </div>

        <div className="input-group">
          <div className="priority-container" style={{ 
            border: '1px solid #000', 
            borderRadius: '25px', 
            padding: '5px 15px', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            height: '40px'
          }}>
            <span style={{ fontSize: '13px', color: '#666' }}>Приоритет</span>
            <div style={{ display: 'flex', gap: '5px' }}>
              {['Normal', 'Middle', 'High'].map(p => (
                <button 
                  key={p} 
                  type="button"
                  className="p-btn" 
                  style={{ 
                    backgroundColor: p === 'Normal' ? '#2ecc71' : p === 'Middle' ? '#f1c40f' : '#e74c3c',
                    opacity: priority === p ? 1 : 0.4,
                    border: 'none', 
                    borderRadius: '10px', 
                    color: '#fff', 
                    padding: '2px 10px', 
                    cursor: 'pointer', 
                    fontSize: '11px',
                    fontWeight: 'bold'
                  }}
                  onClick={() => setPriority(p)}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          {errors.priority && <div className="error-msg">*Укажите приоритет</div>}
        </div>
      </div>


      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <button 
          className="btn-create" 
          onClick={handleCreate}
          style={{
            backgroundColor: '#00b7ff',
            border: '1px solid #000',
            borderRadius: '20px',
            padding: '10px 40px',
            color: '#fff',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold'
          }}
        >
          Создать задачу
        </button>
      </div>
    </div>
  );
};

export default TaskForm;