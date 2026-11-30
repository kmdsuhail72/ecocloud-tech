import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isLight = document.documentElement.classList.contains('light');
    setTheme(isLight ? 'light' : 'dark');
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(next);
    try {
      localStorage.setItem('ecocloud-theme', next);
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const isLight = mounted && theme === 'light';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      aria-label={isLight ? 'Switch to Dark Mode' : 'Switch to Bright Mode'}
      onClick={toggleTheme}
      className="relative inline-flex items-center p-1 rounded-full border border-[var(--border-theme)] bg-[var(--glass-bg-secondary)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
    >
      {/* Sliding Pill Indicator */}
      <span
        aria-hidden="true"
        className={`absolute top-1 bottom-1 w-7 rounded-full transition-transform duration-250 ease-out ${
          isLight
            ? 'translate-x-7 bg-[#167D46] shadow-sm'
            : 'translate-x-0 bg-[#76FF9B]/20 border border-[#76FF9B]/50'
        }`}
      />
      <span
        className={`relative z-10 w-7 h-7 flex items-center justify-center rounded-full transition-colors ${
          !isLight ? 'text-[#76FF9B]' : 'text-[#526B5C]'
        }`}
      >
        <Moon className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
      <span
        className={`relative z-10 w-7 h-7 flex items-center justify-center rounded-full transition-colors ${
          isLight ? 'text-white' : 'text-[#A9C5B5]'
        }`}
      >
        <Sun className="w-3.5 h-3.5" aria-hidden="true" />
      </span>
    </button>
  );
};

