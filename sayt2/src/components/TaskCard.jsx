import React from 'react';

const TaskCard = ({ task, onOpen, onEdit, onDelete }) => {
  const priorityColors = { 
    high: '#ff4d4f', 
    normal: '#52c41a', 
    middle: '#fadb14',
    low: '#1890ff' 
  };

 
  const truncateText = (text, limit) => {
    if (!text) return "";
    return text.length > limit ? text.substring(0, limit) + "..." : text;
  };

  return (
    <div style={{ 
      border: '1.5px solid #000', 
      borderRadius: '25px', 
      padding: '20px', 
      backgroundColor: '#fff',
      display: 'flex',
      flexDirection: 'column',
      width: '250px', 
      minHeight: ' 230px'
    }}>
  
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{ 
          backgroundColor: priorityColors[task.priority] || '#52c41a', 
          color: '#fff', 
          padding: '2px 12px', 
          borderRadius: '15px', 
          fontSize: '11px' 
        }}>
          {task.priority}
        </div>
      </div>
      
    
      <h3 style={{ fontSize: '16px', margin: '10px 0', wordWrap: 'break-word' }}>
        №{task.id} {task.title}
      </h3>
      
      
      <p style={{ 
        fontSize: '13px', 
        color: '#333', 
       
        flexGrow: 1,
        wordWrap: 'break-word', 
        overflowWrap: 'break-word',
        lineHeight: '1.4'
      }}>
        {truncateText(task.description, 50)}
      </p>
      

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <button 
          onClick={() => onOpen(task)}
          style={{ width: '100%', padding: '6px', borderRadius: '20px', border: '1px solid #000', background: '#fff', cursor: 'pointer' }}
        >
          Открыть
        </button>
        <button 
          onClick={() => onEdit(task)}
          style={{ width: '100%', padding: '6px', borderRadius: '20px', border: '1px solid #000', background: '#fff', cursor: 'pointer' }}
        >
          Изменить
        </button>
        <button 
          onClick={() => onDelete(task.id)}
          style={{ width: '100%', padding: '6px', borderRadius: '20px', border: '1px solid #000', background: '#fff', cursor: 'pointer' }}
        >
          Удалить
        </button>
      </div>
    </div>
  );
};

export default TaskCard;