import React from 'react';
import { ShopItem, Badge, ItemCategory, User } from '../types';
import { useUser, SHOP_ITEMS, BADGES } from '../context/UserContext';

// --- ICONS ---
export const Icons = {
  dashboard: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
  courses: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v11.494m-9-5.747h18" /></svg>,
  shop: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
  gem: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-300" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" /></svg>,
  xp: <span className="font-bold text-sm text-accent">XP</span>,
  schedule: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  parent: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.124-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.124-1.283.356-1.857m0 0a3.001 3.001 0 015.688 0M12 12a3 3 0 100-6 3 3 0 000 6z" /></svg>,
  classroom: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>,
  leaderboard: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
  email: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
  game: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M11 17a1 1 0 001.447.894l4-2A1 1 0 0017 15V5a1 1 0 00-1.447-.894l-4 2A1 1 0 0011 7v10zM4 17a1 1 0 001.447.894l4-2A1 1 0 0010 15V5a1 1 0 00-1.447-.894l-4 2A1 1 0 004 7v10z" /></svg>,
  aiTutor: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17.828 17.828a4 4 0 11-5.656-5.656 4 4 0 015.656 5.656zM9 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 1.011V1m0 20.978V22m10.989-10.011H22M1 12h1.011M16.243 4.243l.707-.707M4.95 19.05l.707-.707M19.05 19.05l-.707-.707M4.243 4.95l-.707.707" /></svg>,
};

// --- CARD ---
export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-primary-light/70 backdrop-blur-sm border border-white/10 rounded-2xl shadow-lg p-6 relative overflow-hidden ${className}`}>
    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-glow-start/10 via-transparent to-glow-end/10"></div>
    <div className="relative z-10">{children}</div>
  </div>
);

// --- BUTTON ---
export const Button: React.FC<{ onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void; children: React.ReactNode; className?: string; disabled?: boolean; type?: 'button' | 'submit' | 'reset' }> = ({ onClick, children, className = '', disabled = false, type = 'button' }) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={`px-6 py-2 rounded-lg font-bold text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary relative overflow-hidden ${
      disabled 
        ? 'bg-gray-600 cursor-not-allowed' 
        : `bg-accent hover:bg-cyan-500 active:bg-cyan-600 focus:ring-accent shadow-[0_0_10px_rgba(0,191,255,0.5)] hover:shadow-[0_0_20px_rgba(0,191,255,0.7)] ${className}`
    }`}
  >
    <span className="relative z-10">{children}</span>
  </button>
);

// --- MODAL ---
export const Modal: React.FC<{ isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode; }> = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 animate-fade-in" onClick={onClose}>
            <div className="bg-primary-light/80 backdrop-blur-md rounded-2xl shadow-lg w-full max-w-lg border border-white/20" onClick={(e) => e.stopPropagation()}>
                <div className="p-6 border-b border-white/20 flex justify-between items-center">
                    <h2 className="text-2xl font-bold">{title}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl font-light leading-none">&times;</button>
                </div>
                <div className="p-6">
                    {children}
                </div>
            </div>
        </div>
    );
};


// --- PROGRESS BAR ---
export const ProgressBar: React.FC<{ value: number; max: number; colorClass: string }> = ({ value, max, colorClass }) => {
  const percentage = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="w-full bg-black/30 rounded-full h-4 overflow-hidden border border-white/10">
      <div
        className={`${colorClass} h-4 rounded-full transition-all duration-500 ease-out shadow-[0_0_10px]`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

// --- AVATAR ---
export const Avatar: React.FC<{ config: string; size?: number }> = ({ config, size = 200 }) => {
  return (
    <div 
      className="flex items-center justify-center bg-primary-light rounded-full shadow-lg border-2 border-white/10"
      style={{ width: size, height: size }}
      role="img"
      aria-label="User avatar"
    >
      <span style={{ fontSize: size * 0.6, textShadow: '0 0 15px rgba(0, 191, 255, 0.7)' }}>{config}</span>
    </div>
  );
};

// --- AVATAR CUSTOMIZER ---
export const AvatarCustomizer: React.FC<{}> = () => {
  const { currentUser, dispatch } = useUser();
  if (!currentUser) return null;

  const handleEquip = (item: ShopItem) => {
    dispatch({ type: 'EQUIP_ITEM', payload: { item } });
  };

  const ownedAvatars = SHOP_ITEMS.filter(
    (item) => item.category === ItemCategory.AVATAR && currentUser.inventory.includes(item.id)
  );
  
  return (
    <Card className="flex-grow">
      <h3 className="text-2xl font-bold mb-4 text-white">Customize Avatar</h3>
      <div className="flex flex-wrap gap-3">
        {ownedAvatars.map((item) => {
          const isEquipped = currentUser.avatar === item.asset;
          return (
            <button
              key={item.id}
              onClick={() => handleEquip(item)}
              className={`p-3 rounded-lg border-2 transition-all text-4xl flex flex-col items-center gap-2 ${isEquipped ? 'border-accent bg-accent/20' : 'border-white/20 bg-primary/50 hover:border-accent'}`}
              aria-label={`Equip ${item.name}`}
            >
              <span>{item.asset}</span>
              <span className="text-sm font-semibold">{item.name}</span>
            </button>
          );
        })}
      </div>
    </Card>
  );
};


// --- BADGE DISPLAY ---
export const BadgeDisplay: React.FC<{ user?: User }> = ({ user }) => {
    const { currentUser } = useUser();
    const displayUser = user || currentUser;
    if (!displayUser) return null;
    
    const ownedBadges = BADGES.filter(b => displayUser.badges.includes(b.id));

    return (
        <Card>
            <h3 className="text-2xl font-bold mb-4 text-white">Badges</h3>
            {ownedBadges.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {ownedBadges.map(badge => (
                        <div key={badge.id} className="flex flex-col items-center text-center p-4 bg-primary/50 border border-white/10 rounded-lg" title={badge.description}>
                            <span className="text-4xl mb-2">{badge.icon}</span>
                            <span className="font-bold text-sm">{badge.name}</span>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-slate-400">Complete lessons and challenges to earn badges!</p>
            )}
        </Card>
    );
};


// --- UPCOMING SCHEDULE ---
export const UpcomingSchedule: React.FC = () => {
    const mockSchedule = [
        { id: 1, title: 'Biology Tutoring', time: '4:00 PM', platform: 'Google Meet' },
        { id: 2, title: 'History Group Study', time: '6:30 PM', platform: 'Google Classroom' },
    ];
    return (
        <Card>
            <h3 className="text-2xl font-bold mb-4 text-white flex items-center gap-2">
                <span className="text-accent">{Icons.schedule}</span>
                Upcoming Classes
            </h3>
            <div className="space-y-4">
                {mockSchedule.map(item => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-primary/50 border border-white/10 rounded-lg">
                        <div className="flex items-center gap-4">
                             <div className="bg-accent text-white font-bold text-sm rounded-md px-3 py-2">
                                {item.time}
                            </div>
                            <div>
                                <p className="font-bold">{item.title}</p>
                                <p className="text-sm text-slate-400">{item.platform}</p>
                            </div>
                        </div>
                        <Button className="bg-accent-success/80 hover:bg-accent-success shadow-none hover:shadow-[0_0_15px_var(--accent-success)]">Join</Button>
                    </div>
                ))}
                {mockSchedule.length === 0 && (
                  <p className="text-slate-400">No classes scheduled for today.</p>
                )}
            </div>
        </Card>
    );
};

// --- PARENT SUMMARY ---
export const ParentSummary: React.FC = () => {
    const mockData = {
        lessons: 3,
        xp: 250,
        time: "2h 15m"
    };

    return (
        <Card>
            <h3 className="text-2xl font-bold mb-4 text-white flex items-center gap-2">
                <span className="text-accent">{Icons.parent}</span>
                Parent's Weekly Summary
            </h3>
            <div className="grid grid-cols-3 gap-4 text-center mb-4">
                <div>
                    <p className="text-3xl font-bold text-accent-secondary">{mockData.lessons}</p>
                    <p className="text-sm text-slate-400">Lessons Done</p>
                </div>
                <div>
                    <p className="text-3xl font-bold text-accent-success">{mockData.xp}</p>
                    <p className="text-sm text-slate-400">XP Gained</p>
                </div>
                <div>
                    <p className="text-3xl font-bold text-yellow-400">{mockData.time}</p>
                    <p className="text-sm text-slate-400">Time Spent</p>
                </div>
            </div>
             <Button className="w-full">View Full Progress Report</Button>
        </Card>
    )
};
