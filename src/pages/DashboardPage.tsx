import React from 'react';
import { useUser } from '../context/UserContext';
import { Card, Avatar, AvatarCustomizer, BadgeDisplay, UpcomingSchedule, ParentSummary } from '../components/common';

const PenaltyBoxCard: React.FC = () => {
    const { currentUser } = useUser();
    if (!currentUser?.penaltyBox?.isActive) return null;

    return (
        <Card className="border-2 border-accent-danger shadow-[0_0_20px_var(--accent-danger)]">
            <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">🎯</span>
                <div>
                    <h2 className="text-3xl font-extrabold text-accent-danger">You're in the Penalty Box!</h2>
                    <p className="text-slate-300">This is a special focus mode to help you catch up. Let's do this! 💪</p>
                </div>
            </div>
            <div className="bg-primary/50 p-4 rounded-lg space-y-2">
                <div>
                    <h3 className="font-bold text-slate-400">Reason:</h3>
                    <p>{currentUser.penaltyBox.reason}</p>
                </div>
                 <div>
                    <h3 className="font-bold text-slate-400">Redemption Quest:</h3>
                    <p>{currentUser.penaltyBox.redemptionTask}</p>
                </div>
            </div>
        </Card>
    )
}

export const DashboardPage: React.FC = () => {
  const { currentUser } = useUser();

  if (!currentUser) return null;

  return (
    <div className="space-y-8">
      <PenaltyBoxCard />
      <h1 className="text-4xl font-extrabold text-white tracking-tight">Dashboard</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-8">
          <Card className="flex flex-col items-center">
            <Avatar config={currentUser.avatar} size={200} />
            <h2 className="text-3xl font-bold mt-4">{currentUser.name}</h2>
            <p className="text-accent font-semibold">Level {currentUser.level}</p>
          </Card>
          <ParentSummary />
          <BadgeDisplay />
        </div>
        
        {/* Right Column */}
        <div className="lg:col-span-2 space-y-8">
            <AvatarCustomizer />
            <UpcomingSchedule />
        </div>
      </div>
    </div>
  );
};
