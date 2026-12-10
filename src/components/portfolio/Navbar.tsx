import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Work Languages', to: '/languages' },
  { label: 'Work Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact Us', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-4 z-40 mx-auto max-w-6xl px-4 sm:px-6">
      <nav className="glass-panel rounded-2xl px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between">
          <NavLink
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5"
          >
            <span className="glass-pill glass-rgb-text flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold tracking-tight">
              KV
            </span>
            <span className="text-sm font-semibold tracking-wide text-slate-100">
              Krutarth Visavadiya
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1.5 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2 text-xs font-semibold tracking-wide transition ${
                    isActive
                      ? 'glass-pill text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="glass-pill flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-slate-200 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="mt-3 flex flex-col gap-1.5 border-t border-white/10 pt-3 md:hidden">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-xs font-semibold tracking-wide transition ${
                    isActive
                      ? 'glass-pill text-white'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
