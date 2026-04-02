import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, Ticket } from 'lucide-react';
import './Header.css';

export default function Header() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <header className="header glass">
      <div className="container header-content">
        <Link to="/" className="logo-section">
          <Ticket className="logo-icon" size={28} />
          <h1 className="logo-text text-gradient">CineBook</h1>
        </Link>
        <nav className="nav-actions">
          <button onClick={toggleTheme} className="theme-toggle btn-icon" aria-label="Toggle Theme">
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </nav>
      </div>
    </header>
  );
}
