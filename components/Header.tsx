import React from 'react';
import { User } from '../types';
import { LogoIcon } from './icons/LogoIcon';
import { LogoutIcon } from './icons/LogoutIcon';

interface HeaderProps {
  user: User;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  return (
    <header className="bg-surface border-b border-stroke">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <LogoIcon className="h-8 w-auto text-brand-purple" />
            <span className="text-xl font-bold text-on-surface tracking-tighter">TaskFlow AI</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-on-surface-secondary hidden sm:block">Hello, {user.name}</span>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 text-sm font-semibold text-on-surface-secondary px-3 py-2 rounded-md border border-stroke hover:bg-background transition-colors"
              aria-label="Logout"
            >
              <LogoutIcon className="w-5 h-5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;