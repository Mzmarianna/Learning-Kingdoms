import React from 'react';
import { useUser } from '../context/UserContext';
import { Card, Avatar } from '../components/common';
import { User } from '../types';

interface LeaderboardEntry extends User {
    totalXp: number;
}

export const LeaderboardPage: React.FC = () => {
    const { users, currentUser, xpToNextLevel } = useUser();

    // 1. Filter for students, calculate total XP, and sort them
    const studentLeaderboard: LeaderboardEntry[] = users
        .filter(u => u.role === 'student')
        .map(u => ({
            ...u,
            totalXp: (u.level - 1) * xpToNextLevel + u.xp,
        }))
        .sort((a, b) => b.totalXp - a.totalXp);

    return (
        <div className="space-y-8">
            <h1 className="text-4xl font-extrabold text-white tracking-tight">Global Leaderboard</h1>
            <Card>
                <div className="space-y-2">
                    {/* Header */}
                    <div className="grid grid-cols-12 gap-4 px-4 py-2 text-sm font-bold text-slate-400 uppercase tracking-wider">
                        <div className="col-span-1 text-center">#</div>
                        <div className="col-span-6 md:col-span-5">Student</div>
                        <div className="col-span-2 text-center hidden md:block">Level</div>
                        <div className="col-span-3 md:col-span-4 text-right">Total XP</div>
                    </div>

                    {/* Rows */}
                    {studentLeaderboard.map((student, index) => {
                        const isCurrentUser = student.id === currentUser?.id;
                        const rank = index + 1;
                        let rankDisplay: React.ReactNode = rank;
                        if (rank === 1) rankDisplay = '🥇';
                        if (rank === 2) rankDisplay = '🥈';
                        if (rank === 3) rankDisplay = '🥉';
                        
                        return (
                            <div
                                key={student.id}
                                className={`grid grid-cols-12 gap-4 items-center p-4 rounded-lg transition-all duration-300 ${
                                    isCurrentUser ? 'bg-accent/20 border-2 border-accent scale-105 shadow-[0_0_20px_var(--accent)]' : 'bg-primary/50 border border-transparent'
                                }`}
                            >
                                <div className="col-span-1 text-center font-bold text-xl">{rankDisplay}</div>
                                <div className="col-span-6 md:col-span-5 flex items-center gap-4">
                                    <div className="flex-shrink-0">
                                        <Avatar config={student.avatar} size={40} />
                                    </div>
                                    <span className="font-semibold truncate">{student.name}</span>
                                </div>
                                <div className="col-span-2 text-center hidden md:block">
                                    <span className="font-bold text-accent">Lvl {student.level}</span>
                                </div>
                                <div className="col-span-3 md:col-span-4 text-right font-bold text-accent">
                                    {student.totalXp.toLocaleString()} XP
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Card>
        </div>
    );
};
