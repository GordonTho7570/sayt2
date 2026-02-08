import React from 'react';
import aboutImage from '../assets/Rectangle 53.svg'; 

const AboutPage = ({ onGoToTasks }) => {
  return (
    <div style={{ fontFamily: 'sans-serif', color: '#000', marginTop: '-20px' }}>
      
   
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '60px 0',
        gap: '40px'
      }}>
        
        <div style={{ flex: 1, maxWidth: '500px' }}>
          <p style={{ fontSize: '18px', lineHeight: '1.4', marginBottom: '30px' }}>
            Наше приложение помогает организовать задачи, следить за прогрессом и достигать целей каждый день — легко, удобно и без лишнего хаоса.
          </p>
          
          <button 
            onClick={onGoToTasks} 
            style={{ 
              padding: '10px 25px', 
              borderRadius: '20px', 
              border: '1.5px solid #5eb5f7', 
              background: '#fff', 
              color: '#000', 
              cursor: 'pointer',
              fontSize: '14px'
            }}
          >
            перейти к задачам
          </button>
        </div>

        <div style={{ flex: 1, textAlign: 'right' }}>
          <img 
            src={aboutImage} 
            alt="About Illustration" 
            style={{ width: '100%', maxWidth: '450px', height: 'auto' }} 
          />
        </div>
      </div>

    
      <div style={{ padding: '40px 0', textAlign: 'center' }}>
        <h2 style={{ fontSize: '32px', color: '#0091ff', marginBottom: '10px' }}>Наши ценности</h2>
        <p style={{ color: '#666', marginBottom: '60px', fontSize: '16px' }}>
          Коротко и ясно о том, что делает наше приложение удобным, полезным и незаменимым для вашего ежедневного планирования.
        </p>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr)', 
          gap: '40px',
          textAlign: 'left'
        }}>
          <div>
            <h3 style={{ fontSize: '40px', margin: '0 0 10px 0' }}>01.</h3>
            <h4 style={{ margin: '0 0 10px 0' }}>Просто и эффективно</h4>
            <p style={{ fontSize: '13px', color: '#444' }}>Наше приложение объединяет удобство и мощный функционал: создавайте задачи, отмечайте выполненные и управляйте своим временем.</p>
          </div>
          <div>
            <h3 style={{ fontSize: '40px', margin: '0 0 10px 0' }}>02.</h3>
            <h4 style={{ margin: '0 0 10px 0' }}>Умный трекинг</h4>
            <p style={{ fontSize: '13px', color: '#444' }}>Система отслеживания помогает видеть прогресс, контролировать привычки и структурировать день в одном месте.</p>
          </div>
          <div>
            <h3 style={{ fontSize: '40px', margin: '0 0 10px 0' }}>03.</h3>
            <h4 style={{ margin: '0 0 10px 0' }}>Современный дизайн</h4>
            <p style={{ fontSize: '13px', color: '#444' }}>Интерфейс, который идеально смотрится и работает на любом устройстве — понятно, аккуратно и приятно для глаз.</p>
          </div>
          <div>
            <h3 style={{ fontSize: '40px', margin: '0 0 10px 0' }}>04.</h3>
            <h4 style={{ margin: '0 0 10px 0' }}>Персональные настройки</h4>
            <p style={{ fontSize: '13px', color: '#444' }}>Гибкие категории, напоминания и приоритеты — настройте приложение так, как удобно именно вам.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;