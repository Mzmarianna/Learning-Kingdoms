import React, { useState } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { Card, Avatar, Button, ProgressBar, BadgeDisplay, Modal, Icons } from '../components/common';
import { CustomGoal, TutorNote, User } from '../types';

// --- TUTOR DASHBOARD PAGE ---
export const TutorDashboardPage: React.FC = () => {
    const { currentUser, users } = useUser();
    if (!currentUser) return null;

    const students = users.filter(u => u.role === 'student' && u.tutorId === currentUser.id);

    return (
        <div className="space-y-8">
            <h1 className="text-4xl font-extrabold text-white tracking-tight">Student Roster</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {students.map(student => {
                    const isInPenalty = student.penaltyBox?.isActive === true;
                    return (
                        <Card key={student.id} className={`flex flex-col items-center border-2 ${isInPenalty ? 'border-red-500' : 'border-transparent'}`}>
                             {isInPenalty && <span className="absolute top-3 right-3 text-2xl" title="Student is in the Penalty Box">🎯</span>}
                            <Avatar config={student.avatar} size={120} />
                            <h2 className="text-2xl font-bold mt-4">{student.name}</h2>
                            <p className="text-yellow-400 font-semibold mb-4">Level {student.level}</p>
                            <div className="w-full px-4">
                                <ProgressBar value={student.xp} max={100} colorClass="bg-yellow-500" />
                                <p className="text-sm text-slate-400 text-center mt-1">{student.xp} / 100 XP</p>
                            </div>
                            <NavLink to={`/student/${student.id}`} className="w-full mt-4">
                               <Button className="w-full">View Details</Button>
                            </NavLink>
                        </Card>
                    )
                })}
            </div>
        </div>
    );
};


// --- STUDENT DETAIL PAGE (FOR TUTOR) ---
export const StudentDetailPage: React.FC = () => {
    const { studentId } = useParams<{ studentId: string }>();
    const { currentUser: tutor, users, customGoals, tutorNotes, dispatch } = useUser();
    
    const student = users.find(u => u.id === studentId);

    const [newGoal, setNewGoal] = useState({ title: '', description: '', xp: '50', gems: '10' });
    const [newNote, setNewNote] = useState('');

    if (!student || !tutor) return <div>Student not found.</div>;
    
    const studentGoals = customGoals.filter(g => g.studentId === student.id);
    const studentNotes = tutorNotes.filter(n => n.studentId === student.id);

    const handleAddGoal = (e: React.FormEvent) => {
        e.preventDefault();
        const goal: CustomGoal = {
            id: `cg-${Date.now()}`,
            studentId: student.id,
            tutorId: tutor.id,
            title: newGoal.title,
            description: newGoal.description,
            xp: parseInt(newGoal.xp, 10),
            gems: parseInt(newGoal.gems, 10),
            isCompleted: false,
            createdAt: new Date().toISOString().split('T')[0],
        };
        dispatch({ type: 'ADD_CUSTOM_GOAL', payload: goal });
        setNewGoal({ title: '', description: '', xp: '50', gems: '10' });
    };

    const handleAddNote = (e: React.FormEvent) => {
        e.preventDefault();
        const note: TutorNote = {
            id: `tn-${Date.now()}`,
            studentId: student.id,
            tutorId: tutor.id,
            note: newNote,
            createdAt: new Date().toISOString().split('T')[0],
        };
        dispatch({ type: 'ADD_TUTOR_NOTE', payload: note });
        setNewNote('');
    };

    return (
        <div className="space-y-8">
            <NavLink to="/" className="inline-block mb-4">
                <Button>&larr; Back to Roster</Button>
            </NavLink>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Student Info & Badges */}
                <div className="lg:col-span-1 space-y-8">
                    <Card className="flex flex-col items-center">
                        <Avatar config={student.avatar} size={200} />
                        <h2 className="text-3xl font-bold mt-4">{student.name}</h2>
                        <p className="text-yellow-400 font-semibold">Level {student.level}</p>
                    </Card>
                    <StudentStatusControl student={student} />
                    <ParentCommunication student={student} />
                    <BadgeDisplay user={student} /> 
                </div>

                {/* Right Column: Goals & Notes */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Custom Goals */}
                    <Card>
                        <h3 className="text-2xl font-bold mb-4 text-white">Custom Goals</h3>
                        <form onSubmit={handleAddGoal} className="space-y-4 p-4 bg-gray-800 rounded-lg mb-6">
                            <input type="text" placeholder="Goal Title" value={newGoal.title} onChange={e => setNewGoal({...newGoal, title: e.target.value})} className="w-full bg-gray-700 p-2 rounded" required />
                            <textarea placeholder="Description" value={newGoal.description} onChange={e => setNewGoal({...newGoal, description: e.target.value})} className="w-full bg-gray-700 p-2 rounded" required />
                            <div className="flex gap-4">
                                <input type="number" placeholder="XP" value={newGoal.xp} onChange={e => setNewGoal({...newGoal, xp: e.target.value})} className="w-full bg-gray-700 p-2 rounded" required />
                                <input type="number" placeholder="Gems" value={newGoal.gems} onChange={e => setNewGoal({...newGoal, gems: e.target.value})} className="w-full bg-gray-700 p-2 rounded" required />
                            </div>
                            <Button type="submit" className="w-full">Assign Goal</Button>
                        </form>
                        <div className="space-y-3">
                           {studentGoals.map(goal => (
                               <div key={goal.id} className={`p-3 rounded-lg ${goal.isCompleted ? 'bg-green-500/20' : 'bg-gray-800'}`}>
                                   <p className="font-bold">{goal.title} <span className="text-sm font-normal text-slate-400">({goal.xp} XP, {goal.gems} Gems)</span></p>
                                   <p className="text-slate-300">{goal.description}</p>
                                   <p className="text-xs text-slate-500 mt-1">{goal.isCompleted ? 'Completed' : 'Pending'} on {goal.createdAt}</p>
                               </div>
                           ))}
                        </div>
                    </Card>

                    {/* Tutor Notes */}
                    <Card>
                        <h3 className="text-2xl font-bold mb-4 text-white">Private Tutor Notes</h3>
                         <form onSubmit={handleAddNote} className="space-y-4 p-4 bg-gray-800 rounded-lg mb-6">
                            <textarea placeholder="Write a note..." value={newNote} onChange={e => setNewNote(e.target.value)} className="w-full bg-gray-700 p-2 rounded" required />
                            <Button type="submit" className="w-full">Add Note</Button>
                        </form>
                        <div className="space-y-3">
                           {studentNotes.map(note => (
                               <div key={note.id} className="p-3 bg-gray-800 rounded-lg">
                                   <p>{note.note}</p>
                                   <p className="text-xs text-slate-500 mt-1">Noted on {note.createdAt}</p>
                               </div>
                           ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

const StudentStatusControl: React.FC<{ student: User }> = ({ student }) => {
    const { dispatch } = useUser();
    const [reason, setReason] = useState('');
    const [redemptionTask, setRedemptionTask] = useState('');
    const [showForm, setShowForm] = useState(false);
    const isInPenalty = student.penaltyBox?.isActive === true;

    const handleActivate = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch({
            type: 'ACTIVATE_PENALTY',
            payload: { studentId: student.id, reason, redemptionTask }
        });
        setShowForm(false);
        setReason('');
        setRedemptionTask('');
    };

    const handleDeactivate = () => {
        dispatch({ type: 'DEACTIVATE_PENALTY', payload: { studentId: student.id } });
    };

    return (
        <Card>
            <h3 className="text-2xl font-bold mb-4 text-white">Student Status</h3>
            {isInPenalty ? (
                <div className="space-y-4">
                    <p className="font-semibold"><span className="text-red-400">Status:</span> In Penalty Box 🎯</p>
                    <div className="text-sm bg-gray-800 p-3 rounded-lg">
                        <p><strong className="text-slate-400">Reason:</strong> {student.penaltyBox?.reason}</p>
                        <p><strong className="text-slate-400">Redemption:</strong> {student.penaltyBox?.redemptionTask}</p>
                    </div>
                    <Button onClick={handleDeactivate} className="w-full bg-green-600 hover:bg-green-700">Deactivate Penalty Mode</Button>
                </div>
            ) : (
                 <div className="space-y-4">
                    <p className="font-semibold"><span className="text-green-400">Status:</span> Active</p>
                    <Button onClick={() => setShowForm(!showForm)} className="w-full bg-red-600 hover:bg-red-700">
                        {showForm ? 'Cancel' : 'Activate Penalty Mode'}
                    </Button>
                    {showForm && (
                        <form onSubmit={handleActivate} className="space-y-4 pt-4">
                             <textarea placeholder="Reason for activating (e.g., missed assignment)" value={reason} onChange={e => setReason(e.target.value)} className="w-full bg-gray-700 p-2 rounded" required />
                             <textarea placeholder="Redemption task (e.g., complete quest and apologize)" value={redemptionTask} onChange={e => setRedemptionTask(e.target.value)} className="w-full bg-gray-700 p-2 rounded" required />
                             <Button type="submit" className="w-full">Confirm Activation</Button>
                        </form>
                    )}
                 </div>
            )}
        </Card>
    )
}

const ParentCommunication: React.FC<{ student: User }> = ({ student }) => {
    const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
    const [emailContent, setEmailContent] = useState({ subject: '', body: '' });
    const { showToast } = useUser();

    const handlePrepareEmail = () => {
        if (!student) return;

        const timeSpent = (student.lessonsCompletedThisWeek || 0) * 15; // Estimate 15 mins per lesson
        const timeSpentStr = timeSpent >= 60 ? `${Math.floor(timeSpent / 60)}h ${timeSpent % 60}m` : `${timeSpent}m`;

        const subject = `🌟 Weekly Progress Report for ${student.name}! 🌟`;
        const body = `Hi ${student.parentName || 'Guardian'},\n\nHere's a quick update on ${student.name}'s amazing progress in The Learning League this week! 🚀\n\n- 📚 Quests Completed: ${student.lessonsCompletedThisWeek || 0}\n- ✨ XP Gained: ${student.weeklyXp} XP\n- ⏰ Time Spent Learning: ~${timeSpentStr}\n\n${student.name} is doing a fantastic job! Keep up the great work!\n\nBest,\nThe Learning League Team`;

        setEmailContent({ subject, body });
        setIsEmailModalOpen(true);
    };

    const handleSendEmail = () => {
        console.log("--- SIMULATING EMAIL SEND ---");
        console.log(`To: ${student.parentEmail}`);
        console.log(`Subject: ${emailContent.subject}`);
        console.log(`Body:\n${emailContent.body}`);
        console.log("---------------------------");

        setIsEmailModalOpen(false);
        showToast(`Progress email sent to ${student.parentEmail}!`);
    };

    return (
        <>
            <Card>
                <h3 className="text-2xl font-bold mb-4 text-white flex items-center gap-2">
                    <span className="text-teal-400">{Icons.email}</span>
                     Parent Communication
                </h3>
                <Button onClick={handlePrepareEmail} className="w-full">Send Weekly Progress Email</Button>
            </Card>

            <Modal isOpen={isEmailModalOpen} onClose={() => setIsEmailModalOpen(false)} title="Email Preview">
                <div className="space-y-4">
                    <div>
                        <label className="text-sm font-bold text-slate-400">To:</label>
                        <p className="bg-gray-800 p-2 rounded">{student.parentEmail || 'No email on file'}</p>
                    </div>
                    <div>
                        <label className="text-sm font-bold text-slate-400">Subject:</label>
                        <p className="bg-gray-800 p-2 rounded">{emailContent.subject}</p>
                    </div>
                    <div>
                        <label className="text-sm font-bold text-slate-400">Body:</label>
                        <pre className="bg-gray-800 p-2 rounded whitespace-pre-wrap font-sans max-h-60 overflow-y-auto">{emailContent.body}</pre>
                    </div>
                    <div className="flex justify-end gap-4 pt-4">
                        <Button onClick={() => setIsEmailModalOpen(false)} className="bg-gray-600 hover:bg-gray-700">Cancel</Button>
                        <Button onClick={handleSendEmail} disabled={!student.parentEmail} className="bg-green-600 hover:bg-green-700">Send Email</Button>
                    </div>
                </div>
            </Modal>
        </>
    );
};