import { User } from '../types';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
  onLoginClick: () => void;
  stats: {
    total: number;
    checked: number;
    unchecked: number;
  };
}

export function Header({ user, onLogout, onLoginClick, stats }: HeaderProps) {
  return (
    <header className="bg-primary-600 text-white px-4 py-3 safe-area-top shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🛒</span>
          <h1 className="text-lg font-semibold">Grocery Scanner</h1>
        </div>
        
        <div className="flex items-center gap-3">
          {stats.total > 0 && (
            <div className="text-sm bg-primary-700 px-2 py-1 rounded-full">
              {stats.checked}/{stats.total}
            </div>
          )}
          
          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-sm opacity-90">{user.username}</span>
              <button
                onClick={onLogout}
                className="text-xs bg-primary-700 hover:bg-primary-800 px-2 py-1 rounded transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="text-sm bg-white text-primary-600 hover:bg-primary-50 px-3 py-1 rounded-full font-medium transition-colors"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
