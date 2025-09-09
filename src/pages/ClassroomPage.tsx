import React, { useState } from 'react';
import { Card, Button } from '../components/common';
import { ClassroomInfo } from '../types';

const CLASSROOM_DATA: ClassroomInfo[] = [
    {
        id: 'c-1',
        courseName: 'NIL 6/7 Math',
        classroomLink: 'https://classroom.google.com/c/ODAxMzUzNjYxNDA3?cjc=qqscc6dr',
        classCode: 'qqscc6dr',
        meetingLink: 'https://meet.google.com/dib-wwbq-tvk',
        schedule: 'Mondays, Wednesdays 10:25a.m. PST',
        icon: '🧮'
    },
    {
        id: 'c-2',
        courseName: 'NIL 8th+ Accelerated Math',
        classroomLink: 'https://classroom.google.com/c/ODAxMzUyOTgwNjg5?cjc=ggkcj3fv',
        classCode: 'ggkcj3fv',
        meetingLink: 'https://meet.google.com/zqz-erap-fqm',
        schedule: 'Mondays, Wednesdays 9:40a.m. PST',
        icon: '🚀'
    },
    {
        id: 'c-3',
        courseName: 'NIL ADV Math',
        classroomLink: 'https://classroom.google.com/c/ODAxMzUyMDQxNjIy?cjc=v2qjpzwp',
        classCode: 'v2qjpzwp',
        meetingLink: 'https://meet.google.com/syf-kvte-cif',
        schedule: 'TBD',
        icon: '📈'
    },
    {
        id: 'c-4',
        courseName: 'NIL 6/7 Reading',
        classroomLink: 'https://classroom.google.com/c/ODAxMzUxNDg2OTk3?cjc=6hsbue66',
        classCode: '6hsbue66',
        meetingLink: 'https://meet.google.com/hes-hwyc-ews',
        schedule: 'TBD',
        icon: '📚'
    },
    {
        id: 'c-5',
        courseName: 'NIL 8th Reading',
        classroomLink: 'https://classroom.google.com/c/ODAxMzUzMjY5ODMz?cjc=idx52aqn',
        classCode: 'idx52aqn',
        meetingLink: 'https://meet.google.com/tsx-zjog-rxf',
        schedule: 'Tuesdays, Thursday 9:40am PST',
        icon: '📖'
    },
    {
        id: 'c-6',
        courseName: 'Exec. Func.',
        classroomLink: 'https://classroom.google.com/c/ODAxMzU0MDIxNTI2?cjc=2eyuwse3',
        classCode: '2eyuwse3',
        meetingLink: 'https://meet.google.com/vpw-dmzn-rrj',
        schedule: 'Fridays 11am PST',
        icon: '🧠'
    },
    {
        id: 'c-7',
        courseName: 'Test Prep',
        classroomLink: 'https://classroom.google.com/c/ODAxMzU0MjMzNTU1?cjc=ftz6lymf',
        classCode: 'ftz6lymf',
        meetingLink: 'https://meet.google.com/dpz-mboi-yci',
        schedule: 'Tuesdays 10:25am',
        icon: '📝'
    }
];

export const ClassroomPage: React.FC = () => {
    const [copiedCode, setCopiedCode] = useState<string | null>(null);

    const handleCopy = (code: string) => {
        navigator.clipboard.writeText(code).then(() => {
            setCopiedCode(code);
            setTimeout(() => setCopiedCode(null), 2000); // Reset after 2 seconds
        }).catch(err => {
            console.error('Failed to copy text: ', err);
        });
    };

    const buttonStyles = 'flex-1 text-center px-6 py-2 rounded-lg font-bold text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary shadow-none';

    return (
        <div className="space-y-8">
            <h1 className="text-4xl font-extrabold text-white tracking-tight">My Classrooms</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {CLASSROOM_DATA.map((c) => (
                    <Card key={c.id}>
                        <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                            <span className="text-3xl">{c.icon}</span>
                            {c.courseName}
                        </h3>
                        <div className="space-y-4 text-slate-300">
                            <div className="flex items-center">
                                <strong className="w-32 text-slate-400 flex-shrink-0">Schedule</strong>
                                <span>{c.schedule}</span>
                            </div>
                            <div className="flex items-center">
                                <strong className="w-32 text-slate-400 flex-shrink-0">Class Code</strong>
                                <span className="font-mono bg-primary px-2 py-1 rounded-md text-sm border border-white/20">{c.classCode}</span>
                                <button
                                    onClick={() => handleCopy(c.classCode)}
                                    className="ml-3 px-3 py-1 text-sm font-semibold bg-primary/50 hover:bg-white/10 rounded-lg transition-colors border border-white/20"
                                >
                                    {copiedCode === c.classCode ? 'Copied!' : 'Copy'}
                                </button>
                            </div>
                        </div>
                        <div className="mt-6 flex flex-col sm:flex-row gap-4">
                            <a href={c.classroomLink} target="_blank" rel="noopener noreferrer" className={`${buttonStyles} bg-accent-secondary/80 hover:bg-accent-secondary hover:shadow-[0_0_15px_var(--accent-secondary)]`}>
                                Google Classroom
                            </a>
                            <a href={c.meetingLink} target="_blank" rel="noopener noreferrer" className={`${buttonStyles} bg-accent-success/80 hover:bg-accent-success hover:shadow-[0_0_15px_var(--accent-success)]`}>
                                Join Meeting
                            </a>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};
