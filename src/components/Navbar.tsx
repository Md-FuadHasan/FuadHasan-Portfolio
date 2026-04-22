import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { LayoutDashboard, LogIn, User } from 'lucide-react';
import { auth } from '@/src/lib/firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

export default function Navbar() {
  const location = useLocation();
  const [user] = useAuthState(auth);

  return (
    <nav className="sticky top-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-morphism rounded-full px-8 py-3 translate-y-2">
        <Link to="/" className="text-xl font-extrabold tracking-tighter hover:opacity-80 transition-opacity">
          FUAD<span className="text-gradient">.</span>
        </Link>

        <div className="flex items-center gap-8 text-[11px] font-black uppercase tracking-widest">
          <a href="#home" className="text-gray-400 hover:text-white transition-colors">Home</a>
          <a href="#experience" className="text-gray-400 hover:text-white transition-colors">Experience</a>
          <a href="#skills" className="text-gray-400 hover:text-white transition-colors">Stack</a>
          <a href="#education" className="text-gray-400 hover:text-white transition-colors">Edu</a>
          <a href="#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a>
          {user ? (
            <Link 
              to="/admin" 
              className="group flex items-center gap-2 bg-white text-black px-4 py-2 rounded-full hover:bg-purple-400 hover:text-white transition-all transform hover:scale-105"
            >
              <LayoutDashboard size={16} />
              <span>Dashboard</span>
            </Link>
          ) : (
            <Link 
              to="/login" 
              className="group flex items-center gap-2 border border-white/20 px-4 py-2 rounded-full hover:bg-white hover:text-black transition-all"
            >
              <LogIn size={16} />
              <span>Admin</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

function NavLink({ to, children, active }: { to: string; children: React.ReactNode; active?: boolean }) {
  return (
    <Link to={to} className="relative group overflow-hidden">
      <span className={active ? 'text-white' : 'text-gray-400 group-hover:text-white transition-colors'}>
        {children}
      </span>
      {active && (
        <motion.div 
          layoutId="nav-underline"
          className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-purple-500 to-pink-500"
        />
      )}
    </Link>
  );
}
