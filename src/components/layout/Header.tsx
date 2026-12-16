'use client';
import { useState } from "react";
  interface Props {
    isLoggedIn: boolean;
  }
export function Header({ isLoggedIn }: Props) {
   const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  return (
<header className="header">
      <div className="header-container">
        <a href="#home" className="logo">
          DL<span className="logo-dot">.</span>
        </a>
      <button 
        className={`hamburger ${isOpen ? 'open' : ''}`} 
        onClick={toggleMenu} 
        aria-label="Toggle menu"
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>
        <nav className={`nav ${isOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link active">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#skills" className="nav-link">Skills</a>
          <a href="#contact" className="nav-link">Contact</a>
          {isLoggedIn ? (
            <a href="/dashboard" className="nav-link">
              Dashboard
            </a>
          ) : (
            <a href="/login" className="nav-link">
              Login
            </a>
          )}
        </nav>

        <a href="#contact" className="btn-primary">
          <p>Let&rsquo;s talk.</p>
        </a>
      </div>
    </header>
  );
}