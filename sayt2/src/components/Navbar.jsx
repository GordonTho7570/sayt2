import React from 'react';

const Navbar = ({ currentPage, setPage }) => {
  const s = {
    nav: { display: 'flex', justifyContent: 'center', gap: '40px', padding: '20px 0', borderBottom: '1px solid #eee' },
    tab: { cursor: 'pointer', color: '#555', fontSize: '14px' },
    activeTab: { borderBottom: '2px solid #0056b3', paddingBottom: '3px', fontWeight: 'bold', cursor: 'pointer', color: '#000', fontSize: '14px' },
  };

  return (
    <div style={s.nav}>
      <div 
        style={currentPage === 'main' || currentPage === 'details' ? s.activeTab : s.tab} 
        onClick={() => setPage('main')}
      >
        Task Manager
      </div>
      <div 
        style={currentPage === 'about' ? s.activeTab : s.tab} 
        onClick={() => setPage('about')}
      >
        О приложении
      </div>
    </div>
  );
};

export default Navbar;