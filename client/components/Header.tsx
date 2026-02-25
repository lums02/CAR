import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAdmin, adminUsername, logoutAdmin } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutAdmin();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">✨</span>
            </div>
            <span className="font-bold text-xl text-primary hidden sm:inline">CarShine</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-foreground hover:text-accent transition-colors">
              Accueil
            </Link>
            <Link to="/services" className="text-foreground hover:text-accent transition-colors">
              Services
            </Link>
            <Link to="/booking" className="text-foreground hover:text-accent transition-colors">
              Réserver
            </Link>
            {!isAdmin && (
              <Link to="/login" className="text-foreground hover:text-accent transition-colors">
                Admin
              </Link>
            )}
          </nav>

          {/* Admin Info & Logout */}
          <div className="hidden md:flex items-center gap-4">
            {isAdmin ? (
              <>
                <span className="text-sm text-muted-foreground">
                  Connecté: <strong>{adminUsername}</strong>
                </span>
                <Link
                  to="/admin"
                  className="text-foreground hover:text-accent transition-colors"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-sm bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-blue-900 transition-colors"
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <Link
                to="/booking"
                className="btn-primary"
              >
                Réserver Maintenant
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-foreground"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-4">
            <Link
              to="/"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link
              to="/services"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              to="/booking"
              className="text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Réserver
            </Link>
            {!isAdmin ? (
              <>
                <Link
                  to="/login"
                  className="text-foreground hover:text-accent transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Admin
                </Link>
                <Link
                  to="/booking"
                  className="btn-primary inline-block"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Réserver Maintenant
                </Link>
              </>
            ) : (
              <>
                <div className="text-sm text-muted-foreground">
                  Connecté: <strong>{adminUsername}</strong>
                </div>
                <Link
                  to="/admin"
                  className="text-foreground hover:text-accent transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-sm bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-blue-900 transition-colors text-left"
                >
                  Déconnexion
                </button>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
};
