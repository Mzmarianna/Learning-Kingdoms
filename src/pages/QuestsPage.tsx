import React, { useState, useEffect } from 'react';
import { Course, Lesson, QuizQuestion, ExternalGoal, AIGeneratedPlan, VideoSuggestion } from '../types';
import { useUser } from '../context/UserContext';
import { Card, Button, ProgressBar, Icons } from '../components/common';
import { generateLessonContent, generateQuiz, generateVideoSuggestion } from '../services/geminiService';
import { marked } from 'marked';

// --- MOCK DATA ---
const NIL_MATH_COURSE: Course = {
  id: 'c3',
  title: 'NIL Math 6/7',
  description: 'Learn key math concepts through the exciting world of Name, Image, and Likeness (NIL) deals for student athletes.',
  icon: '🏅',
  lessons: [
    { id: 'NM67W1', title: 'Draft Day & NIL Goals', topic: 'Identifying math strengths and setting SMART goals for NIL careers.' },
    { id: 'NM67W2', title: 'Jersey Sponsorship Sales', topic: 'Using multiplication to calculate revenue from jersey sales.' },
    { id: 'NM67W3', title: 'Agent Fee Splits', topic: 'Using division to split earnings between athlete, agent, and team.' },
    { id: 'NM67W4', title: 'Event Scheduling', topic: 'Using LCM & GCF to schedule NIL events and practice.' },
    { id: 'NM67W5', title: 'Energy Drink Deal', topic: 'Using fractions to design product sizes & prices for sponsors.' },
    { id: 'NM67W6', title: 'Field Naming Rights', topic: 'Calculating area & perimeter for NIL-branded fields.' },
    { id: 'NM67W7', title: 'Locker Room Sponsorship', topic: 'Using probability to predict locker sponsor choices.' },
    { id: 'NM67W8', title: 'Player Draft Lottery', topic: 'Using probability & stats to calculate odds in NIL deal lotteries.' },
    { id: 'NM67W9', title: 'Athlete Endorsement Rankings', topic: 'Applying statistics to compare NIL athlete performances.' },
    { id: 'NM67W10', title: 'Facility Naming Bids', topic: 'Using algebraic expressions to plan NIL facility budgets.' },
    { id: 'NM67W11', title: 'Sponsorship Calculations', topic: 'Using order of operations to calculate NIL earnings.' },
    { id: 'NM67W12', title: 'Basketball Playbook Budgets', topic: 'Creating algebraic expressions for NIL budgets.' },
    { id: 'NM67W13', title: 'League Ranking Points', topic: 'Using integers to track wins, losses, and NIL points.' },
    { id: 'NM67W14', title: 'Event Travel Costs', topic: 'Calculating unit rates and speeds for NIL event travel.' },
    { id: 'NM67W15', title: 'Tournament Planning', topic: 'Reviewing statistics to design NIL tournaments.' },
    { id: 'NM67W16', title: 'Portfolio & NIL Showcase', topic: 'Using rates & speed to create a final NIL math portfolio.' },
  ],
};

const COURSES: Course[] = [
  NIL_MATH_COURSE,
  {
    id: 'c4',
    title: 'NIL 8th+ Accelerated Math',
    description: 'Advanced mathematical concepts for maximizing NIL opportunities, focusing on investments, and market analysis.',
    icon: '🚀',
    lessons: [
      { id: 'NAM8W1', title: 'Advanced NIL Analytics', topic: 'Using statistical analysis and data modeling to project NIL earning potential.' },
      { id: 'NAM8W2', title: 'Investment Strategies', topic: 'Applying principles of compound interest and investment returns to NIL earnings.' },
      { id: 'NAM8W3', title: 'Contract Valuations', topic: 'Using linear equations and functions to model and evaluate complex NIL contract offers.' },
    ]
  },
  {
    id: 'c5',
    title: 'NIL 8th Reading',
    description: 'Develop critical reading and comprehension skills by analyzing NIL contracts, media articles, and brand communications.',
    icon: '📖',
    lessons: [
      { id: 'NR8W1', title: 'Deconstructing Contracts', topic: 'Analyzing the language and structure of legal NIL contracts to identify key clauses and obligations.' },
      { id: 'NR8W2', title: 'Media Literacy & Branding', topic: 'Critically evaluating news articles and social media posts related to athlete branding.' },
    ]
  },
  {
    id: 'c6',
    title: 'Test Prep',
    description: 'Sharpen your skills and strategies for standardized tests to excel academically.',
    icon: '📝',
    lessons: [
      { id: 'TPW1', title: 'Baseline Assessment', topic: 'MAP/IXL Baseline' },
      { id: 'TPW2', title: 'Timed Writing Intro + Organizer', topic: 'Essay Setup & Mind Mapping' },
      { id: 'TPW3', title: 'Timed Essay #1 + Self-Eval', topic: 'Writing Under Pressure' },
      { id: 'TPW4', title: 'Reading Comp Mini-Test', topic: 'Close Reading & Annotation' },
      { id: 'TPW5', title: 'Timed Essay #2 + Peer Review', topic: 'Essay Structure & Clarity' },
      { id: 'TPW6', title: 'Test Taking Reflection', topic: 'Metacognition' },
      { id: 'TPW7', title: 'PSAT-Style Passage', topic: 'Strategy & Analysis' },
      { id: 'TPW8', title: 'Root Word Challenge', topic: 'Vocab Development' },
      { id: 'TPW9', title: 'Timed Essay #3 + Organizer', topic: 'Fluency & Transitions' },
      { id: 'TPW10', title: 'Test Mindset Workshop', topic: 'Growth Mindset' },
      { id: 'TPW11', title: 'PSAT Practice Test', topic: 'Timed Practice Test' },
      { id: 'TPW12', title: 'Vocabulary Games', topic: 'Test Vocabulary' },
      { id: 'TPW13', title: 'Reading Comp Games', topic: 'Comprehension' },
      { id: 'TPW14', title: 'Math Mini-Test', topic: 'Quick Assessment' },
      { id: 'TPW15', title: 'Test Strategies Review', topic: 'Skills Review' },
      { id: 'TPW16', title: 'Final Test & Timed Essay', topic: 'Final Reflection/Test' },
    ]
  },
  {
    id: 'c7',
    title: 'Executive Functioning',
    description: 'Master essential skills for organization, time management, and self-regulation.',
    icon: '🧠',
    lessons: [
      { id: 'EFW1', title: 'Executive Function Overview', topic: 'Self-Awareness' },
      { id: 'EFW2', title: 'Backpack Organization', topic: 'Task Initiation' },
      { id: 'EFW3', title: 'Calendar Mastery', topic: 'Time Management' },
      { id: 'EFW4', title: 'Task Batching/Blocking', topic: 'Planning & Organization' },
      { id: 'EFW5', title: 'Mindful Mornings', topic: 'Self-Regulation' },
      { id: 'EFW6', title: 'Getting Things Done List', topic: 'Task Initiation' },
      { id: 'EFW7', title: 'Visual Organizer Challenge', topic: 'Visual Planning' },
      { id: 'EFW8', title: 'Self-Reflection Journal', topic: 'Self-Awareness' },
      { id: 'EFW9', title: 'Digital Backpack Organization', topic: 'Digital Organization' },
      { id: 'EFW10', title: 'Calendar Skills & Timers', topic: 'Time Management' },
      { id: 'EFW11', title: 'Done is Better Than Perfect', topic: 'Self-Compassion' },
      { id: 'EFW12', title: 'Pomodoro Power Challenge', topic: 'Focus & Time Management' },
      { id: 'EFW13', title: 'Digital Clean-Up Day', topic: 'Organization' },
      { id: 'EFW14', title: 'Break the Task Mini-Project', topic: 'Task Breakdown' },
      { id: 'EFW15', title: 'Portfolio Presentation', topic: 'Public Speaking' },
      { id: 'EFW16', title: 'Confidence Celebration', topic: 'Self-Reflection/Growth' },
    ]
  },
  {
    id: 'c1', title: 'Biology Basics', description: 'Explore the amazing world of living organisms.', icon: '🧬',
    lessons: [
      { id: 'l1-1', title: 'The Cell', topic: 'The structure and function of a biological cell' },
      { id: 'l1-2', title: 'Photosynthesis', topic: 'How plants create their own food using sunlight' },
    ],
  },
  {
    id: 'c2', title: 'Ancient Civilizations', description: 'Travel back in time to discover great empires.', icon: '🏺',
    lessons: [
      { id: 'l2-1', title: 'Ancient Egypt', topic: 'The pyramids, pharaohs, and life on the Nile' },
      { id: 'l2-2', title: 'The Roman Empire', topic: 'The rise and fall of the Roman Empire' },
    ],
  },
];

const EXTERNAL_GOALS: ExternalGoal[] = [
    { id: 'g1', platform: 'IXL', title: 'Algebra Basics', description: 'Complete the skill "Solve one-step equations".', xp: 75, gems: 20 },
    { id: 'g2', platform: 'Nearpod', title: 'The Water Cycle', description: 'Participate in the live interactive lesson.', xp: 60, gems: 15 },
];


type ViewState = 'list' | 'detail' | 'lesson';

// --- REWARD CONSTANTS ---
const BASE_XP_PER_LESSON = 50;
const BONUS_XP_PER_CORRECT_ANSWER = 10;
const BASE_GEMS_PER_LESSON = 10;
const BONUS_GEMS_PER_CORRECT_ANSWER = 5;

export const QuestsPage: React.FC = () => {
  const [view, setView] = useState<ViewState>('list');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const handleSelectCourse = (course: Course) => {
    setSelectedCourse(course);
    setView('detail');
  };
  
  const handleSelectLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setView('lesson');
  };

  const backToList = () => {
    setView('list');
    setSelectedCourse(null);
  }

  const backToDetail = () => {
      setView('detail');
      setSelectedLesson(null);
  }

  switch(view) {
    case 'list':
        return <CourseList onSelectCourse={handleSelectCourse} />;
    case 'detail':
        return <CourseDetail course={selectedCourse!} onSelectLesson={handleSelectLesson} onBack={backToList} />;
    case 'lesson':
        return <LessonView lesson={selectedLesson!} onBack={backToDetail}/>;
    default:
        return <CourseList onSelectCourse={handleSelectCourse} />;
  }
};

const AIPlanDisplay: React.FC<{ plan: AIGeneratedPlan }> = ({ plan }) => {
    const { dispatch } = useUser();
    const XP_PER_TASK = 40;
    const GEMS_PER_TASK = 10;

    const handleCompleteTask = (taskTitle: string) => {
        dispatch({
            type: 'COMPLETE_AI_TASK',
            payload: { planId: plan.id, taskTitle, xp: XP_PER_TASK, gems: GEMS_PER_TASK }
        });
    };

    return (
        <Card className="border-2 border-accent-secondary shadow-[0_0_20px_var(--accent-secondary)]">
            <h2 className="text-3xl font-bold text-white mb-2">{plan.planTitle}</h2>
            <p className="text-slate-400 mb-6 italic">Your personalized AI mission from your tutor!</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                {/* Lessons Column */}
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-accent-secondary flex items-center gap-2">📚 Lessons</h3>
                    {plan.lessons.map(task => (
                        <div key={task.title} className={`p-3 rounded-lg ${task.isCompleted ? 'bg-accent-success/10' : 'bg-primary/50'}`}>
                           <p className={`font-bold ${task.isCompleted ? 'line-through text-slate-400' : ''}`}>{task.title}</p>
                           <p className={`text-sm ${task.isCompleted ? 'line-through text-slate-500' : 'text-slate-300'}`}>{task.topic}</p>
                           <Button 
                                onClick={() => handleCompleteTask(task.title)} 
                                disabled={task.isCompleted} 
                                className={`w-full mt-2 text-sm py-1 shadow-none ${task.isCompleted ? 'bg-accent-success/80' : 'bg-accent-secondary/80 hover:bg-accent-secondary'}`}
                            >
                                {task.isCompleted ? 'Completed ✔' : 'Mark as Complete'}
                            </Button>
                        </div>
                    ))}
                </div>

                {/* Games Column */}
                <div className="space-y-4">
                     <h3 className="text-2xl font-bold text-accent-secondary flex items-center gap-2">🎮 Games</h3>
                    {plan.games.map(task => (
                        <div key={task.title} className={`p-3 rounded-lg ${task.isCompleted ? 'bg-accent-success/10' : 'bg-primary/50'}`}>
                           <p className={`font-bold ${task.isCompleted ? 'line-through text-slate-400' : ''}`}>{task.title}</p>
                           <p className={`text-sm ${task.isCompleted ? 'line-through text-slate-500' : 'text-slate-300'}`}>{task.description}</p>
                           <Button 
                                onClick={() => handleCompleteTask(task.title)} 
                                disabled={task.isCompleted} 
                                className={`w-full mt-2 text-sm py-1 shadow-none ${task.isCompleted ? 'bg-accent-success/80' : 'bg-accent-secondary/80 hover:bg-accent-secondary'}`}
                            >
                                {task.isCompleted ? 'Completed ✔' : 'Mark as Complete'}
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </Card>
    );
};

const CourseList: React.FC<{ onSelectCourse: (course: Course) => void }> = ({ onSelectCourse }) => {
    const { currentUser, customGoals, aiGeneratedPlans, dispatch } = useUser();

    if (!currentUser) return null;
    
    const studentAIPlans = aiGeneratedPlans.filter(p => p.studentId === currentUser.id);
    
    const handleCompleteExternalGoal = (goal: ExternalGoal) => {
        if (window.confirm(`Have you completed the goal "${goal.title}" on ${goal.platform}?`)) {
            dispatch({ type: 'COMPLETE_EXTERNAL_GOAL', payload: { goalId: goal.id, xp: goal.xp, gems: goal.gems }});
        }
    }

    const handleCompleteCustomGoal = (goalId: string) => {
        dispatch({ type: 'COMPLETE_CUSTOM_GOAL', payload: { goalId } });
    }

    const studentCustomGoals = customGoals.filter(g => g.studentId === currentUser.id);

    return (
        <div className="space-y-8">
            <h1 className="text-4xl font-extrabold text-white tracking-tight">Quests</h1>

            {/* AI Learning Plan Section */}
            {studentAIPlans.map(plan => <AIPlanDisplay key={plan.id} plan={plan} />)}
            
            {/* Custom Goals Section */}
            {studentCustomGoals.length > 0 && (
                <div>
                    <h2 className="text-3xl font-bold text-white mb-4">Custom Goals</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {studentCustomGoals.map(goal => (
                             <Card key={goal.id} className="flex flex-col border-2 border-accent-secondary/50">
                                <div className="flex-grow">
                                    <div className="flex justify-between items-start">
                                        <div>
                                             <span className={`text-sm font-bold text-accent-secondary`}>Assigned by Tutor</span>
                                            <h3 className="text-xl font-bold">{goal.title}</h3>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="flex items-center gap-1 font-semibold text-accent">{goal.xp} {Icons.xp}</span>
                                            <span className="flex items-center gap-1 font-semibold text-yellow-300">{goal.gems} {Icons.gem}</span>
                                        </div>
                                    </div>
                                    <p className="text-slate-300 mt-2">{goal.description}</p>
                                </div>
                                <Button onClick={() => handleCompleteCustomGoal(goal.id)} disabled={goal.isCompleted} className={`w-full mt-4 shadow-none ${goal.isCompleted ? 'bg-accent-success/80' : 'bg-accent-secondary/80 hover:bg-accent-secondary'}`}>
                                    {goal.isCompleted ? 'Completed' : 'Mark as Complete'}
                                </Button>
                            </Card>
                        ))}
                    </div>
                </div>
            )}
            
            {/* Partner Goals Section */}
            <div>
                <h2 className="text-3xl font-bold text-white mb-4">Partner Goals</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {EXTERNAL_GOALS.map(goal => {
                        const isCompleted = currentUser.completedGoals.includes(goal.id);
                        return (
                             <Card key={goal.id} className="flex flex-col">
                                <div className="flex-grow">
                                    <div className="flex justify-between items-start">
                                        <div>
                                             <span className={`text-sm font-bold ${goal.platform === 'IXL' ? 'text-accent-success' : 'text-accent'}`}>{goal.platform}</span>
                                            <h3 className="text-xl font-bold">{goal.title}</h3>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="flex items-center gap-1 font-semibold text-accent">{goal.xp} {Icons.xp}</span>
                                            <span className="flex items-center gap-1 font-semibold text-yellow-300">{goal.gems} {Icons.gem}</span>
                                        </div>
                                    </div>
                                    <p className="text-slate-400 mt-2">{goal.description}</p>
                                </div>
                                <Button onClick={() => handleCompleteExternalGoal(goal)} disabled={isCompleted} className={`w-full mt-4 shadow-none ${isCompleted ? 'bg-accent-success/80' : ''}`}>
                                    {isCompleted ? 'Completed' : 'Mark as Complete'}
                                </Button>
                            </Card>
                        )
                    })}
                </div>
            </div>

            {/* EduQuest Lessons Section */}
            <div>
                 <h2 className="text-3xl font-bold text-white mb-4">EduQuest Lessons</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {COURSES.map(course => {
                        const completedLessons = course.lessons.filter(l => currentUser.completedLessons.includes(l.id)).length;
                        const totalLessons = course.lessons.length;
                        
                        return (
                            <Card key={course.id} className="flex flex-col hover:scale-105 hover:border-accent border-2 border-transparent transition-all duration-300">
                                <div className="flex-grow">
                                    <div className="text-4xl mb-4">{course.icon}</div>
                                    <h2 className="text-2xl font-bold">{course.title}</h2>
                                    <p className="text-slate-400 mt-2">{course.description}</p>
                                </div>
                                <div className="mt-6">
                                    <ProgressBar value={completedLessons} max={totalLessons} colorClass="bg-accent-success shadow-accent-success" />
                                    <p className="text-sm text-slate-400 mt-2">{completedLessons} / {totalLessons} lessons completed</p>
                                    <Button onClick={() => onSelectCourse(course)} className="w-full mt-4">View Course</Button>
                                </div>
                            </Card>
                        )
                    })}
                </div>
            </div>
        </div>
    );
}

const CourseDetail: React.FC<{ course: Course; onSelectLesson: (lesson: Lesson) => void; onBack: () => void }> = ({ course, onSelectLesson, onBack }) => {
    const { currentUser } = useUser();
    if (!currentUser) return null;

    return (
        <div className="space-y-6">
            <Button onClick={onBack} className="bg-gray-600 hover:bg-gray-500 shadow-none hover:shadow-lg">&larr; Back to Quests</Button>
            <h1 className="text-4xl font-extrabold text-white tracking-tight">{course.icon} {course.title}</h1>
            <div className="space-y-4">
                {course.lessons.map(lesson => {
                    const isCompleted = currentUser.completedLessons.includes(lesson.id);
                    return (
                         <div key={lesson.id} onClick={() => onSelectLesson(lesson)} className="flex items-center justify-between p-4 bg-primary-light/70 border border-white/10 rounded-lg cursor-pointer hover:bg-white/10 transition-colors">
                            <h3 className="text-xl font-bold">{lesson.title}</h3>
                            <span className={`px-3 py-1 text-sm font-bold rounded-full ${isCompleted ? 'bg-accent-success/20 text-accent-success' : 'bg-primary'}`}>
                                {isCompleted ? 'Completed' : 'Start'}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

// --- LESSON VIEW SUB-COMPONENTS ---

type LessonStage = 'loading' | 'content' | 'quiz' | 'results';

const LessonView: React.FC<{ lesson: Lesson; onBack: () => void; }> = ({ lesson, onBack }) => {
    const [stage, setStage] = useState<LessonStage>('loading');
    const [content, setContent] = useState('');
    const [quiz, setQuiz] = useState<QuizQuestion[]>([]);
    const [videoSuggestion, setVideoSuggestion] = useState<VideoSuggestion | null>(null);
    const [score, setScore] = useState(0);
    const [xpEarned, setXpEarned] = useState(0);
    const [gemsEarned, setGemsEarned] = useState(0);
    const { dispatch, currentUser } = useUser();
    
    useEffect(() => {
        const fetchContent = async () => {
            setStage('loading');
            setContent('');
            setQuiz([]);
            setVideoSuggestion(null);

            const cacheKey = `eduquest-lesson-${lesson.id}`;
            const cachedData = localStorage.getItem(cacheKey);

            if (cachedData) {
                try {
                    const { content: cachedContent, quiz: cachedQuiz, videoSuggestion: cachedVideo } = JSON.parse(cachedData);
                    if (cachedContent && Array.isArray(cachedQuiz) && cachedQuiz.length > 0) {
                        setContent(cachedContent);
                        setQuiz(cachedQuiz);
                        setVideoSuggestion(cachedVideo || null);
                        setStage('content');
                        return;
                    }
                } catch (e) {
                    console.error("Failed to parse cached lesson data:", e);
                }
            }

            const lessonContent = await generateLessonContent(lesson.topic);
            setContent(lessonContent); 

            const [quizQuestions, videoSugg] = await Promise.all([
                generateQuiz(lesson.topic, lessonContent),
                generateVideoSuggestion(lesson.topic)
            ]);
            
            try {
                const dataToCache = { content: lessonContent, quiz: quizQuestions, videoSuggestion: videoSugg };
                localStorage.setItem(cacheKey, JSON.stringify(dataToCache));
            } catch (e) {
                console.error("Failed to cache lesson data:", e);
            }
            
            setQuiz(quizQuestions);
            setVideoSuggestion(videoSugg);
            setStage('content');
        };
        fetchContent();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [lesson]);

    const handleQuizComplete = (finalScore: number) => {
        setScore(finalScore);
        
        if (currentUser && !currentUser.completedLessons.includes(lesson.id)) {
            const calculatedXp = BASE_XP_PER_LESSON + (finalScore * BONUS_XP_PER_CORRECT_ANSWER);
            const calculatedGems = BASE_GEMS_PER_LESSON + (finalScore * BONUS_GEMS_PER_CORRECT_ANSWER);
            setXpEarned(calculatedXp);
            setGemsEarned(calculatedGems);
            dispatch({ type: 'COMPLETE_LESSON', payload: { lessonId: lesson.id, xp: calculatedXp, gems: calculatedGems } });
        } else {
            setXpEarned(0);
            setGemsEarned(0);
        }
        setStage('results');
    };

    return (
        <div className="max-w-4xl mx-auto">
            <Button onClick={onBack} className="mb-4 bg-gray-600 hover:bg-gray-500 shadow-none hover:shadow-lg">&larr; Back to Course</Button>
            <Card>
                <h2 className="text-3xl font-bold mb-4">{lesson.title}</h2>
                {stage === 'loading' && <div className="text-center p-8"><p>Preparing your lesson...</p><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto mt-4"></div></div>}
                {stage === 'content' && <LessonContent content={content} videoSuggestion={videoSuggestion} onContinue={() => setStage('quiz')} />}
                {stage === 'quiz' && <QuizView questions={quiz} onComplete={handleQuizComplete} />}
                {stage === 'results' && <ResultsView score={score} total={quiz.length} xpEarned={xpEarned} gemsEarned={gemsEarned} onContinue={onBack} />}
            </Card>
        </div>
    );
};

const LessonContent: React.FC<{ content: string; videoSuggestion: VideoSuggestion | null; onContinue: () => void }> = ({ content, videoSuggestion, onContinue }) => {
    const htmlContent = marked(content);
    return (
        <div>
            <div className="prose prose-invert max-w-none prose-headings:text-accent" dangerouslySetInnerHTML={{ __html: htmlContent }}></div>
            
            {videoSuggestion && (
                <div className="mt-8 pt-6 border-t border-white/20">
                    <h3 className="text-2xl font-bold text-accent-secondary mb-4 flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M2 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2-2H4a2 2 0 01-2-2V6zm14.553 1.106l-4.09 2.922a1 1 0 01-1.113 0l-4.09-2.922A1 1 0 013 7.051V13a1 1 0 001 1h12a1 1 0 001-1V7.051a1 1 0 01-.447-.945z" />
                        </svg>
                        AI-Suggested Video
                    </h3>
                    <p className="text-slate-300 mb-4">Need a different perspective? Here's a video the AI found to help explain the topic.</p>
                    <div className="aspect-video rounded-lg overflow-hidden border border-white/20 bg-primary">
                        <iframe 
                            src={`https://www.youtube.com/embed/${videoSuggestion.videoId}`}
                            title={videoSuggestion.title}
                            frameBorder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowFullScreen
                            className="w-full h-full"
                        ></iframe>
                    </div>
                     <p className="text-sm text-slate-400 mt-2 text-center"><em>{videoSuggestion.title}</em></p>
                </div>
            )}

            <Button onClick={onContinue} className="w-full mt-8">Start Quiz</Button>
        </div>
    );
};

const QuizView: React.FC<{ questions: QuizQuestion[]; onComplete: (score: number) => void }> = ({ questions, onComplete }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
    const [score, setScore] = useState(0);

    const handleAnswer = (index: number) => {
        if (selectedAnswer !== null) return;
        
        setSelectedAnswer(index);
        const correct = index === questions[currentQuestionIndex].correctAnswerIndex;
        setIsCorrect(correct);
        if (correct) {
            setScore(s => s + 1);
        }
    };
    
    const handleNext = () => {
        setSelectedAnswer(null);
        setIsCorrect(null);
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(i => i + 1);
        } else {
            onComplete(score);
        }
    }

    const q = questions[currentQuestionIndex];
    return (
        <div>
            <p className="text-sm text-slate-400 mb-2">Question {currentQuestionIndex + 1} of {questions.length}</p>
            <h3 className="text-xl font-semibold mb-6">{q.question}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {q.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrectAnswer = index === q.correctAnswerIndex;
                    let buttonClass = 'bg-primary/50 hover:bg-white/10 border border-white/20';
                    if (isSelected) {
                        buttonClass = isCorrect ? 'bg-accent-success/80 border-accent-success' : 'bg-accent-danger/80 border-accent-danger';
                    } else if (selectedAnswer !== null && isCorrectAnswer) {
                        buttonClass = 'bg-accent-success/80 border-accent-success';
                    }
                    
                    return (
                        <button key={index} onClick={() => handleAnswer(index)} disabled={selectedAnswer !== null} className={`p-4 rounded-lg text-left transition-colors disabled:cursor-not-allowed ${buttonClass}`}>
                            {option}
                        </button>
                    )
                })}
            </div>
            {selectedAnswer !== null && (
                <div className="mt-6 text-center">
                    <p className={`text-lg font-bold ${isCorrect ? 'text-accent-success' : 'text-accent-danger'}`}>
                        {isCorrect ? 'Correct!' : 'Not quite!'}
                    </p>
                    <Button onClick={handleNext} className="mt-2">
                        {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'View Results'}
                    </Button>
                </div>
            )}
        </div>
    );
};

const ResultsView: React.FC<{ score: number; total: number; xpEarned: number; gemsEarned: number; onContinue: () => void }> = ({ score, total, xpEarned, gemsEarned, onContinue }) => {
    const percentage = total > 0 ? Math.round((score/total) * 100) : 0;
    const earnedRewardsThisTime = xpEarned > 0 || gemsEarned > 0;
    
    return (
        <div className="text-center p-8">
            <h2 className="text-3xl font-bold text-accent">Lesson Complete!</h2>
            <p className="text-5xl font-extrabold my-4">{percentage}%</p>
            <p className="text-lg">You answered {score} out of {total} questions correctly.</p>
            
            {earnedRewardsThisTime ? (
                <div className="mt-6 flex justify-center gap-6">
                    <div className="bg-primary/50 p-4 rounded-lg border border-white/10">
                        <p className="text-sm text-slate-400">XP Earned</p>
                        <p className="text-2xl font-bold text-accent">+{xpEarned}</p>
                    </div>
                    <div className="bg-primary/50 p-4 rounded-lg border border-white/10">
                        <p className="text-sm text-slate-400">Gems Earned</p>
                        <p className="text-2xl font-bold text-yellow-300">+{gemsEarned}</p>
                    </div>
                </div>
            ) : (
                <p className="mt-6 text-slate-400">You have already earned the rewards for this lesson. Well done on the practice!</p>
            )}

            <Button onClick={onContinue} className="mt-8">Continue</Button>
        </div>
    );
};
