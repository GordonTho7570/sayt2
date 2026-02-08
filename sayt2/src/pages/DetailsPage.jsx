import React from 'react';

const DetailsPage = ({ task, onBack }) => {
  if (!task) return null;
  const priorityColors = { high: '#ff4d4f', normal: '#52c41a', low: '#1890ff' };

  return (
    <div style={{ padding: '40px 8%', fontFamily: 'sans-serif' }}>
      <div onClick={onBack} style={{ color: '#5eb5f7', cursor: 'pointer', marginBottom: '20px', display: 'flex', alignItems: 'center' }}>
        <span style={{ fontSize: '20px', marginRight: '5px' }}>‹</span> Назад
      </div>

      <div style={{ 
        
        maxWidth: '550px', backgroundColor: '#fff',
        wordWrap: 'break-word', overflowWrap: 'break-word' 
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h2 style={{ margin: 0, fontSize: '20px' }}>№{task.id} {task.title}</h2>
          <div style={{ backgroundColor: priorityColors[task.priority], color: '#fff', padding: '4px 15px', borderRadius: '20px', fontSize: '12px' }}>
            {task.priority}
          </div>
        </div>
        <p style={{ fontSize: '14px', lineHeight: '1.5', color: '#000', margin: 0 }}>
          {task.description}
        </p>
      </div>
    </div>
  );
};

export default DetailsPage;