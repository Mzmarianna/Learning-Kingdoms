import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { Card, Avatar, Button, Modal } from '../components/common';

export const ProfilePage: React.FC = () => {
    const { currentUser, dispatch, showToast, resetProgress } = useUser();
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(currentUser?.name || '');
    const [isResetModalOpen, setIsResetModalOpen] = useState(false);

    if (!currentUser) return null;

    const handleNameChange = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch({ type: 'SET_NAME', payload: { name } });
        showToast('Your name has been updated!');
        setIsEditing(false);
    };

    const handleReset = () => {
        setIsResetModalOpen(false);
        resetProgress();
    };

    return (
        <>
            <div className="space-y-8">
                <h1 className="text-4xl font-extrabold text-white tracking-tight">My Profile</h1>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Profile Card */}
                    <div className="lg:col-span-1">
                        <Card className="flex flex-col items-center p-8">
                            <Avatar config={currentUser.avatar} size={150} />
                            <h2 className="text-3xl font-bold mt-4">{currentUser.name}</h2>
                            <p className="text-accent font-semibold">Level {currentUser.level}</p>
                            <div className="mt-6 w-full grid grid-cols-3 gap-4 text-center">
                                <div className="bg-primary/50 p-3 rounded-lg border border-white/10">
                                    <p className="text-2xl">✨</p>
                                    <p className="text-xl font-bold">{(currentUser.level - 1) * 100 + currentUser.xp}</p>
                                    <p className="text-xs text-slate-400">Total XP</p>
                                </div>
                                <div className="bg-primary/50 p-3 rounded-lg border border-white/10">
                                    <p className="text-2xl">💎</p>
                                    <p className="text-xl font-bold">{currentUser.gems}</p>
                                    <p className="text-xs text-slate-400">Gems</p>
                                </div>
                                <div className="bg-primary/50 p-3 rounded-lg border border-white/10">
                                    <p className="text-2xl">🔥</p>
                                    <p className="text-xl font-bold">{currentUser.loginStreak}</p>
                                    <p className="text-xs text-slate-400">Day Streak</p>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Right Column: Settings */}
                    <div className="lg:col-span-2 space-y-8">
                        <Card>
                            <h3 className="text-2xl font-bold mb-4 text-white">Edit Profile</h3>
                            {!isEditing ? (
                                <div className="flex items-center justify-between">
                                    <p className="text-slate-300">Display Name: <span className="font-bold text-white">{currentUser.name}</span></p>
                                    <Button onClick={() => setIsEditing(true)}>Edit</Button>
                                </div>
                            ) : (
                                <form onSubmit={handleNameChange} className="space-y-4">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-slate-300">
                                            Display Name
                                        </label>
                                        <input
                                            id="name"
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            required
                                            className="mt-1 block w-full px-3 py-2 bg-primary border border-white/20 rounded-md text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
                                        />
                                    </div>
                                    <div className="flex gap-4">
                                        <Button type="submit">Save Changes</Button>
                                        <Button onClick={() => { setIsEditing(false); setName(currentUser.name); }} className="bg-gray-600 hover:bg-gray-500 shadow-none hover:shadow-lg">
                                            Cancel
                                        </Button>
                                    </div>
                                </form>
                            )}
                        </Card>
                        
                        <Card className="border-2 border-accent-danger/50 shadow-[0_0_20px_var(--accent-danger)]">
                             <h3 className="text-2xl font-bold mb-2 text-accent-danger">Danger Zone</h3>
                             <p className="text-slate-300 mb-4">Resetting your progress is permanent and cannot be undone.</p>
                             <Button onClick={() => setIsResetModalOpen(true)} className="bg-accent-danger/80 hover:bg-accent-danger shadow-none hover:shadow-[0_0_15px_var(--accent-danger)]">
                                Reset All Progress
                             </Button>
                        </Card>
                    </div>
                </div>
            </div>
            
            <Modal isOpen={isResetModalOpen} onClose={() => setIsResetModalOpen(false)} title="Confirm Progress Reset">
                <p className="text-slate-300 mb-6">Are you absolutely sure you want to reset all your progress? This will delete your level, XP, gems, and items permanently.</p>
                <div className="flex justify-end gap-4">
                    <Button onClick={() => setIsResetModalOpen(false)} className="bg-gray-600 hover:bg-gray-500 shadow-none hover:shadow-lg">
                        Cancel
                    </Button>
                     <Button onClick={handleReset} className="bg-accent-danger/80 hover:bg-accent-danger shadow-none hover:shadow-[0_0_15px_var(--accent-danger)]">
                        Yes, Reset Progress
                    </Button>
                </div>
            </Modal>
        </>
    );
};
