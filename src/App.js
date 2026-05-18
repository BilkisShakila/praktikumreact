import React from 'react';
import './App.css';

function App() {
  return (
    <div className="dev-portal">
      {/* Top Navbar */}
      <nav className="top-nav">
        <div className="nav-left">
          <span className="logo-icon">🛡️</span>
          <a href="#docs" className="nav-link">Docs</a>
          <a href="#api" className="nav-link">API</a>
          <a href="#guides" className="nav-link">Guides</a>
        </div>
        <div className="nav-right">
          <input type="text" placeholder="Search..." className="search-bar" />
          <button className="search-button">🔍</button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <h1>Welcome to the Dev Portal</h1>
        <p>Your one-stop destination for all development resources.</p>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2024 Dev Portal. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;       