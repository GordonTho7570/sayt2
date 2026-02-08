import React, { useState } from 'react';
import trashIcon from '../assets/musor.svg'; 
import editIcon from '../assets/Vector.svg';

const EditPage = ({ task, onBack, onSave, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);

  const priorityColors = { high: '#ff4d4f', normal: '#52c41a', low: '#1890ff' };

  const toggleEdit = () => {
    if (isEditing) onSave({ ...task, title, description });
    setIsEditing(!isEditing);
  };

  return (
    <div style={{ padding: '40px 8%', fontFamily: 'sans-serif' }}>
      <div onClick={onBack} style={{ color: '#5eb5f7', cursor: 'pointer', marginBottom: '20px', display: 'flex', alignItems: 'center' }}>
        <span style={{ fontSize: '20px', marginRight: '5px' }}>‹</span> Назад
      </div>

      <div style={{ 
        border: '2px solid #000', borderRadius: '30px', padding: '30px', 
        maxWidth: '550px', backgroundColor: '#fff',
        wordWrap: 'break-word', overflowWrap: 'break-word' 
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          {isEditing ? (
            <input 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              style={{ fontSize: '20px', fontWeight: 'bold', border: 'none', outline: 'none', background: 'transparent', width: '70%', padding: 0 }}
            />
          ) : (
            <h2 style={{ margin: 0, fontSize: '20px' }}>№{task.id} {title}</h2>
          )}
          <div style={{ backgroundColor: priorityColors[task.priority], color: '#fff', padding: '4px 15px', borderRadius: '20px', fontSize: '12px' }}>
            {task.priority}
          </div>
        </div>

        <div style={{ marginBottom: '40px' }}>
          {isEditing ? (
            <textarea 
              value={description} 
              onChange={(e) => setDescription(e.target.value)}
              style={{ width: '100%', minHeight: '100px', fontSize: '14px', border: 'none', outline: 'none', background: 'transparent', resize: 'none', padding: 0, fontFamily: 'inherit' }}
            />
          ) : (
            <p style={{ fontSize: '14px', lineHeight: '1.5', color: '#000', margin: 0 }}>{description}</p>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <img src={trashIcon} alt="delete" onClick={() => onDelete(task.id)} style={{ width: '25px', height: '25px', cursor: 'pointer' }} />
          <img src={editIcon} alt="edit" onClick={toggleEdit} style={{ width: '25px', height: '25px', cursor: 'pointer' }} />
        </div>
      </div>
    </div>
  );
};

export default EditPage;