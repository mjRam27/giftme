import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Gift, LayoutDashboard, Users, Activity, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

function Sidebar({ user, currentPage }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    window.location.href = '/';
  };

  const menuItems = [
    { id: 'dashboard', label: 'My Wishlists', icon: LayoutDashboard, path: '/dashboard' },
    { id: 'friends', label: 'Friends', icon: Users, path: '/friends' },
    { id: 'activity', label: 'Activity', icon: Activity, path: '/activity' },
  ];

  return (
    <>
      <aside className="hidden lg:flex w-64 bg-white border-r border-border fixed h-screen flex-col">
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <Gift className="w-8 h-8 text-primary" />
            <h1 className="font-display text-2xl font-bold text-text-primary">GiftMe</h1>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                  isActive
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                }`}
                data-testid={`nav-${item.id}`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-4 p-3 rounded-lg bg-background-subtle">
            <Avatar className="w-10 h-10">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback className="bg-primary text-white">
                {user?.name?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-text-primary truncate">{user?.name}</p>
              <p className="text-xs text-text-secondary truncate">{user?.email}</p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full rounded-lg gap-2 border-border hover:bg-status-error hover:text-white hover:border-status-error"
            data-testid="logout-button"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </Button>
        </div>
      </aside>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border z-50">
        <nav className="flex justify-around p-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all duration-200 ${
                  isActive ? 'text-primary' : 'text-text-secondary'
                }`}
                data-testid={`mobile-nav-${item.id}`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{item.label}</span>
              </button>
            );
          })}
          <button
            onClick={handleLogout}
            className="flex flex-col items-center gap-1 px-4 py-2 rounded-lg text-text-secondary"
            data-testid="mobile-logout"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-xs font-medium">Logout</span>
          </button>
        </nav>
      </div>
    </>
  );
}

export default Sidebar;
