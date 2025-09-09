import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { Card, Button } from '../components/common';

export const LoginPage: React.FC = () => {
  const { login } = useUser();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [role, setRole] = useState<'student' | 'tutor' | 'parent'>('student');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await login(username, password);
    if (!success) {
      setError('Invalid username or password.');
    }
  };

  const handleDemoLogin = async () => {
    setError('');
    // Using ChampKnixon as the demo student
    const success = await login('ChampKnixon', 'AthleteKB');
    if (!success) {
      setError('Could not log in demo user.');
    }
  };

  const placeholders = {
    student: { user: 'e.g., ChampKnixon', pass: 'e.g., AthleteKB' },
    tutor: { user: 'e.g., Mz. Marianna', pass: 'e.g., tutorpassword' },
    parent: { user: '', pass: '' },
  };
  
  const getRoleButtonClass = (buttonRole: 'student' | 'tutor') => {
    const isActive = role === buttonRole;
    if (buttonRole === 'student') {
        return isActive ? 'bg-accent/90 text-black shadow-[0_0_15px_var(--accent)]' : 'text-slate-300 hover:bg-white/10';
    }
    if (buttonRole === 'tutor') {
        return isActive ? 'bg-accent-secondary/90 text-black shadow-[0_0_15px_var(--accent-secondary)]' : 'text-slate-300 hover:bg-white/10';
    }
    return '';
  }

  return (
    <div className="flex items-center justify-center h-screen bg-transparent p-4">
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-white">
                <span className="text-accent">Edu</span>Quest
            </h1>
            <p className="text-slate-400">Your Learning Adventure Awaits!</p>
        </div>
        
        {/* Role Selector */}
        <div className="flex justify-center mb-6 bg-primary p-1 rounded-lg border border-white/10">
          <button 
            onClick={() => setRole('student')}
            className={`px-4 py-2 text-sm font-bold rounded-md flex-1 transition-all duration-300 ${getRoleButtonClass('student')}`}
          >
            Student
          </button>
          <button 
            onClick={() => setRole('tutor')}
            className={`px-4 py-2 text-sm font-bold rounded-md flex-1 transition-all duration-300 ${getRoleButtonClass('tutor')}`}
          >
            Tutor
          </button>
          <button 
            disabled
            className="px-4 py-2 text-sm font-bold rounded-md flex-1 transition-colors text-slate-500 cursor-not-allowed relative"
            title="Parent portal coming soon!"
          >
            Parent
            <span className="absolute -top-1 -right-1 text-xs bg-fuchsia-500 text-white font-semibold rounded-full px-1.5 py-0.5 transform scale-75">Soon</span>
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {role !== 'parent' && (
            <>
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-slate-300">
                  Username
                </label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="mt-1 block w-full px-3 py-2 bg-primary border border-white/20 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
                  placeholder={placeholders[role].user}
                  autoComplete="username"
                />
              </div>
              <div>
                <label htmlFor="password"className="block text-sm font-medium text-slate-300">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="mt-1 block w-full px-3 py-2 bg-primary border border-white/20 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
                  placeholder={placeholders[role].pass}
                  autoComplete="current-password"
                />
              </div>

              {error && <p className="text-accent-danger text-sm text-center">{error}</p>}

              <Button type="submit" className="w-full">
                Login
              </Button>
            </>
          )}
        </form>
        
        {role === 'student' && (
          <div className="mt-4">
             <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-white/20"></div>
                <span className="flex-shrink mx-4 text-slate-400 text-sm">Or</span>
                <div className="flex-grow border-t border-white/20"></div>
            </div>
            <button 
              onClick={handleDemoLogin}
              className="w-full bg-transparent border-2 border-slate-600 text-slate-300 px-6 py-2 rounded-lg font-bold hover:bg-slate-800 hover:border-slate-500 transition-all"
            >
              🚀 Login as Demo Student
            </button>
          </div>
        )}
      </Card>
    </div>
  );
};
