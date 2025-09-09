import React, { createContext, useReducer, useContext, ReactNode, useState, useEffect } from 'react';
import { User, ShopItem, Badge, ItemCategory, CustomGoal, TutorNote, AIGeneratedPlan } from '../types';
import { USERS, CUSTOM_GOALS as MOCK_CUSTOM_GOALS, TUTOR_NOTES as MOCK_TUTOR_NOTES } from '../data/students';

// --- MOCK DATA (Simulates a database) ---

export const SHOP_ITEMS: ShopItem[] = [
  { id: 'avatar-1', name: 'Basketballer', category: ItemCategory.AVATAR, price: 0, currency: 'gems', asset: '🏀'},
  { id: 'avatar-2', name: 'Footballer', category: ItemCategory.AVATAR, price: 200, currency: 'gems', asset: '🏈'},
  { id: 'avatar-3', name: 'Soccer Player', category: ItemCategory.AVATAR, price: 200, currency: 'gems', asset: '⚽️'},
  { id: 'avatar-4', name: 'Baseball Player', category: ItemCategory.AVATAR, price: 200, currency: 'gems', asset: '⚾️'},
  { id: 'avatar-5', name: 'Skateboarder', category: ItemCategory.AVATAR, price: 300, currency: 'gems', asset: '🛹'},
  { id: 'avatar-6', name: 'Boxer', category: ItemCategory.AVATAR, price: 40, currency: 'xp', asset: '🥊', description: "Costs XP instead of Gems!"},
  { id: 'avatar-7', name: 'Karateka', category: ItemCategory.AVATAR, price: 60, currency: 'xp', asset: '🥋', description: "Costs XP instead of Gems!"},
  { id: 'reward-1', name: 'Robux Voucher', category: ItemCategory.REWARD, price: 1000, currency: 'gems', asset: 'robux', description: 'Redeem for a code from your coach!' },
];

export const BADGES: Badge[] = [
  // General Badges
  { id: 'b1', name: 'First Steps', description: 'Complete your first lesson.', icon: '👣' },
  { id: 'b2', name: 'Science Whiz', description: 'Complete the "Biology Basics" course.', icon: '🔬' },
  { id: 'b3', name: 'History Buff', description: 'Complete the "Ancient Civilizations" course.', icon: '🏛️' },
  { id: 'b4', name: 'Shopaholic', description: 'Buy your first item from the shop.', icon: '🛍️' },
  { id: 'b5', name: 'Level Up!', description: 'Reach level 2.', icon: '⭐' },
  // NIL Math Badges
  { id: 'NM67W1', name: 'Draft Pick', description: 'Complete the "Draft Day & NIL Goals" quest.', icon: '🏆' },
  { id: 'NM67W2', name: 'Deal Maker', description: 'Complete the "Jersey Sponsorship Sales" quest.', icon: '💰' },
  { id: 'NM67W3', name: 'Revenue Referee', description: 'Complete the "Agent Fee Splits" quest.', icon: '🤝' },
  { id: 'NM67W4', name: 'Schedule Champ', description: 'Complete the "Event Scheduling" quest.', icon: '📅' },
  { id: 'NM67W5', name: 'Fuel Manager', description: 'Complete the "Energy Drink Deal" quest.', icon: '🥤' },
  { id: 'NM67W6', name: 'Field Designer', description: 'Complete the "Field Naming Rights" quest.', icon: '⚽️' },
  { id: 'NM67W7', name: 'Locker Pro', description: 'Complete the "Locker Room Sponsorship" quest.', icon: '🏟️' },
  { id: 'NM67W8', name: 'Stat Star', description: 'Complete the "Player Draft Lottery" quest.', icon: '🎲' },
  { id: 'NM67W9', name: 'Data Champ', description: 'Complete the "Athlete Endorsement Rankings" quest.', icon: '📊' },
  { id: 'NM67W10', name: 'Expression Expert', description: 'Complete the "Facility Naming Bids" quest.', icon: '🏀' },
  { id: 'NM67W11', name: 'Contract Calculator', description: 'Complete the "Sponsorship Calculations" quest.', icon: '🧮' },
  { id: 'NM67W12', name: 'Budget Boss', description: 'Complete the "Basketball Playbook Budgets" quest.', icon: '📘' },
  { id: 'NM67W13', name: 'Bracket Builder', description: 'Complete the "League Ranking Points" quest.', icon: '🏈' },
  { id: 'NM67W14', name: 'Relay Racer', description: 'Complete the "Event Travel Costs" quest.', icon: '🚗' },
  { id: 'NM67W15', name: 'Review Champ', description: 'Complete the "Tournament Planning" quest.', icon: '🏆' },
  { id: 'NM67W16', name: 'Hall of Fame', description: 'Complete the "Portfolio & NIL Showcase" quest.', icon: '🎖️' },
  // Test Prep Badges
  { id: 'TPW1', name: 'Game Changer', description: 'Complete the "Baseline Assessment" quest.', icon: '🎯' },
  { id: 'TPW2', name: 'MVP', description: 'Complete the "Timed Writing Intro + Organizer" quest.', icon: '✍️' },
  { id: 'TPW3', name: 'Power Player', description: 'Complete the "Timed Essay #1 + Self-Eval" quest.', icon: '📝' },
  { id: 'TPW4', name: 'Hustle Award', description: 'Complete the "Reading Comp Mini-Test" quest.', icon: '🏃' },
  { id: 'TPW5', name: 'Team Captain', description: 'Complete the "Timed Essay #2 + Peer Review" quest.', icon: '🧑‍✈️' },
  { id: 'TPW6', name: 'Scholar Athlete', description: 'Complete the "Test Taking Reflection" quest.', icon: '🎓' },
  { id: 'TPW7', name: 'Victory Badge', description: 'Complete the "PSAT-Style Passage" quest.', icon: '✌️' },
  { id: 'TPW8', name: 'Clutch Performer', description: 'Complete the "Root Word Challenge" quest.', icon: '💥' },
  { id: 'TPW9', name: 'Golden Goal', description: 'Complete the "Timed Essay #3 + Organizer" quest.', icon: '🥅' },
  { id: 'TPW10', name: 'All-Star', description: 'Complete the "Test Mindset Workshop" quest.', icon: '🌟' },
  { id: 'TPW11', name: 'Fast Break', description: 'Complete the "PSAT Practice Test" quest.', icon: '💨' },
  { id: 'TPW12', name: 'Star Player', description: 'Complete the "Vocabulary Games" quest.', icon: '⭐' },
  { id: 'TPW13', name: 'Playmaker', description: 'Complete the "Reading Comp Games" quest.', icon: '♟️' },
  { id: 'TPW14', name: 'Captain Clutch', description: 'Complete the "Math Mini-Test" quest.', icon: '💪' },
  { id: 'TPW15', name: 'Super Bowl MVP', description: 'Complete the "Test Strategies Review" quest.', icon: '🏈' },
  { id: 'TPW16', name: 'Hall of Famer', description: 'Complete the "Final Test & Timed Essay" quest.', icon: '🏛️' },
  // Executive Functioning Badges
  { id: 'EFW1', name: 'Insightful Start', description: 'Complete the "Executive Function Overview" quest.', icon: '💡' },
  { id: 'EFW2', name: 'Pack Master', description: 'Complete the "Backpack Organization" quest.', icon: '🎒' },
  { id: 'EFW3', name: 'Time Tamer', description: 'Complete the "Calendar Mastery" quest.', icon: '⏳' },
  { id: 'EFW4', name: 'Efficiency Expert', description: 'Complete the "Task Batching/Blocking" quest.', icon: '⚙️' },
  { id: 'EFW5', name: 'Zen Starter', description: 'Complete the "Mindful Mornings" quest.', icon: '🧘' },
  { id: 'EFW6', name: 'Task Tackler', description: 'Complete the "Getting Things Done List" quest.', icon: '✔️' },
  { id: 'EFW7', name: 'Visual Virtuoso', description: 'Complete the "Visual Organizer Challenge" quest.', icon: '🎨' },
  { id: 'EFW8', name: 'Mindful Mapper', description: 'Complete the "Self-Reflection Journal" quest.', icon: '📔' },
  { id: 'EFW9', name: 'Digital Dynamo', description: 'Complete the "Digital Backpack Organization" quest.', icon: '💻' },
  { id: 'EFW10', name: 'Schedule Sensei', description: 'Complete the "Calendar Skills & Timers" quest.', icon: '🗓️' },
  { id: 'EFW11', name: 'Progress Pro', description: 'Complete the "Done is Better Than Perfect" quest.', icon: '👍' },
  { id: 'EFW12', name: 'Focus Champion', description: 'Complete the "Pomodoro Power Challenge" quest.', icon: '🍅' },
  { id: 'EFW13', name: 'Digital Declutterer', description: 'Complete the "Digital Clean-Up Day" quest.', icon: '🧹' },
  { id: 'EFW14', name: 'Project Pro', description: 'Complete the "Break the Task Mini-Project" quest.', icon: '🧩' },
  { id: 'EFW15', name: 'Confident Speaker', description: 'Complete the "Portfolio Presentation" quest.', icon: '🎤' },
  { id: 'EFW16', name: 'Growth Guru', description: 'Complete the "Confidence Celebration" quest.', icon: '🌱' },
];

const XP_PER_LEVEL = 100;

interface AppState {
  users: User[];
  currentUser: User | null;
  customGoals: CustomGoal[];
  tutorNotes: TutorNote[];
  aiGeneratedPlans: AIGeneratedPlan[];
}

// --- REDUCER ---

type Action =
  | { type: 'SET_CURRENT_USER'; payload: User | null }
  | { type: 'COMPLETE_LESSON'; payload: { lessonId: string; xp: number; gems: number } }
  | { type: 'COMPLETE_EXTERNAL_GOAL'; payload: { goalId: string; xp: number; gems: number } }
  | { type: 'BUY_ITEM'; payload: { item: ShopItem } }
  | { type: 'EQUIP_ITEM'; payload: { item: ShopItem } }
  | { type: 'SET_NAME'; payload: { name: string } }
  | { type: 'ADD_CUSTOM_GOAL'; payload: CustomGoal }
  | { type: 'ADD_TUTOR_NOTE'; payload: TutorNote }
  | { type: 'COMPLETE_CUSTOM_GOAL'; payload: { goalId: string } }
  | { type: 'ACTIVATE_PENALTY'; payload: { studentId: string; reason: string; redemptionTask: string } }
  | { type: 'DEACTIVATE_PENALTY'; payload: { studentId: string } }
  | { type: 'ADD_AI_PLAN'; payload: AIGeneratedPlan }
  | { type: 'COMPLETE_AI_TASK'; payload: { planId: string; taskTitle: string; xp: number; gems: number } };


const appReducer = (state: AppState, action: Action): AppState => {
  // Helper function to update both currentUser and the users array
  const syncUserUpdates = (updatedUser: User): Partial<AppState> => {
      const newUsers = state.users.map(u => u.id === updatedUser.id ? updatedUser : u);
      // Also update the currentUser in the state if it's the one being changed
      const newCurrentUser = state.currentUser?.id === updatedUser.id ? updatedUser : state.currentUser;
      return { currentUser: newCurrentUser, users: newUsers };
  };

  switch (action.type) {
    case 'SET_CURRENT_USER': {
        const user = action.payload;
        if (!user) {
            return { ...state, currentUser: null };
        }
        // When setting current user, also update them in the main list to persist changes.
        const newUsers = state.users.map(u => u.id === user.id ? user : u);
        return { ...state, currentUser: user, users: newUsers };
    }
    
    case 'ADD_CUSTOM_GOAL':
        return {...state, customGoals: [...state.customGoals, action.payload]};
    
    case 'ADD_TUTOR_NOTE':
        return {...state, tutorNotes: [...state.tutorNotes, action.payload]};

    case 'ADD_AI_PLAN':
        return {...state, aiGeneratedPlans: [...state.aiGeneratedPlans, action.payload]};
    
    case 'ACTIVATE_PENALTY': {
      const { studentId, reason, redemptionTask } = action.payload;
      const userToUpdate = state.users.find(u => u.id === studentId);
      if (!userToUpdate) return state;

      const updatedUser = { ...userToUpdate, penaltyBox: { isActive: true, reason, redemptionTask } };
      return { ...state, ...syncUserUpdates(updatedUser) };
    }

    case 'DEACTIVATE_PENALTY': {
        const { studentId } = action.payload;
        const userToUpdate = state.users.find(u => u.id === studentId);
        if (!userToUpdate) return state;

        const updatedUser = { ...userToUpdate, penaltyBox: null };
        return { ...state, ...syncUserUpdates(updatedUser) };
    }

    case 'COMPLETE_AI_TASK': {
        if (!state.currentUser || state.currentUser.role !== 'student') return state;

        const { planId, taskTitle, xp, gems } = action.payload;
        const plan = state.aiGeneratedPlans.find(p => p.id === planId);
        if (!plan) return state;
        
        const wasAlreadyCompleted = plan.lessons.find(l => l.title === taskTitle)?.isCompleted || plan.games.find(g => g.title === taskTitle)?.isCompleted;

        if(wasAlreadyCompleted) return state; // Do nothing if already completed

        // Mark lesson or game as completed
        const newLessons = plan.lessons.map(l => l.title === taskTitle ? { ...l, isCompleted: true } : l);
        const newGames = plan.games.map(g => g.title === taskTitle ? { ...g, isCompleted: true } : g);

        // Add XP and gems
        let updatedUser = { ...state.currentUser };
        updatedUser.xp += xp;
        updatedUser.weeklyXp += xp;
        updatedUser.gems += gems;

        if (updatedUser.xp >= XP_PER_LEVEL) {
            updatedUser.level += 1;
            updatedUser.xp -= XP_PER_LEVEL;
            if (updatedUser.level === 2 && !updatedUser.badges.includes('b5')) {
                updatedUser.badges = [...updatedUser.badges, 'b5'];
            }
        }
        
        return {
            ...state,
            ...syncUserUpdates(updatedUser),
            aiGeneratedPlans: state.aiGeneratedPlans.map(p => p.id === planId ? { ...p, lessons: newLessons, games: newGames } : p)
        }
    }


    case 'COMPLETE_CUSTOM_GOAL': {
        if (!state.currentUser || state.currentUser.role !== 'student') return state;
        
        const goal = state.customGoals.find(g => g.id === action.payload.goalId);
        if (!goal || goal.isCompleted) return state;

        let updatedUser = { ...state.currentUser };
        updatedUser.xp += goal.xp;
        updatedUser.weeklyXp += goal.xp;
        updatedUser.gems += goal.gems;

        if (updatedUser.xp >= XP_PER_LEVEL) {
            updatedUser.level += 1;
            updatedUser.xp -= XP_PER_LEVEL;
            if (updatedUser.level === 2 && !updatedUser.badges.includes('b5')) {
                updatedUser.badges = [...updatedUser.badges, 'b5'];
            }
        }
        
        return {
            ...state,
            ...syncUserUpdates(updatedUser),
            customGoals: state.customGoals.map(g => g.id === action.payload.goalId ? { ...g, isCompleted: true } : g)
        }
    }

    // USER-SPECIFIC ACTIONS
    case 'COMPLETE_LESSON': {
      if (!state.currentUser) return state;
      let updatedUser = { ...state.currentUser };
      if (updatedUser.completedLessons.includes(action.payload.lessonId)) return state;

      updatedUser.xp += action.payload.xp;
      updatedUser.weeklyXp += action.payload.xp;
      updatedUser.gems += action.payload.gems;
      updatedUser.completedLessons = [...updatedUser.completedLessons, action.payload.lessonId];
      
      if (!updatedUser.badges.includes('b1')) {
        updatedUser.badges = [...updatedUser.badges, 'b1'];
      }
      
      const lessonBadge = BADGES.find(b => b.id === action.payload.lessonId);
      if (lessonBadge && !updatedUser.badges.includes(lessonBadge.id)) {
        updatedUser.badges = [...updatedUser.badges, lessonBadge.id];
      }

      if (updatedUser.xp >= XP_PER_LEVEL) {
        updatedUser.level += 1;
        updatedUser.xp -= XP_PER_LEVEL;
        if (updatedUser.level === 2 && !updatedUser.badges.includes('b5')) {
            updatedUser.badges = [...updatedUser.badges, 'b5'];
        }
      }
      return {...state, ...syncUserUpdates(updatedUser)};
    }
     case 'COMPLETE_EXTERNAL_GOAL': {
      if (!state.currentUser) return state;
      let updatedUser = { ...state.currentUser };
      if (updatedUser.completedGoals.includes(action.payload.goalId)) return state;

      updatedUser.xp += action.payload.xp;
      updatedUser.weeklyXp += action.payload.xp;
      updatedUser.gems += action.payload.gems;
      updatedUser.completedGoals = [...updatedUser.completedGoals, action.payload.goalId];

      if (updatedUser.xp >= XP_PER_LEVEL) {
        updatedUser.level += 1;
        updatedUser.xp -= XP_PER_LEVEL;
         if (updatedUser.level === 2 && !updatedUser.badges.includes('b5')) {
            updatedUser.badges = [...updatedUser.badges, 'b5'];
        }
      }
      return {...state, ...syncUserUpdates(updatedUser)};
    }
    case 'BUY_ITEM': {
      if (!state.currentUser) return state;
      let updatedUser = { ...state.currentUser };
      const { item } = action.payload;

      if (updatedUser.inventory.includes(item.id)) {
        return state; // Already owned
      }
      
      let purchaseSuccessful = false;
      if (item.currency === 'gems' && updatedUser.gems >= item.price) {
        updatedUser.gems -= item.price;
        purchaseSuccessful = true;
      } else if (item.currency === 'xp' && updatedUser.xp >= item.price) {
        updatedUser.xp -= item.price;
        purchaseSuccessful = true;
      }

      if (purchaseSuccessful) {
        updatedUser.inventory = [...updatedUser.inventory, item.id];
        if (!updatedUser.badges.includes('b4')) {
          updatedUser.badges = [...updatedUser.badges, 'b4'];
        }
      }
      
      return {...state, ...syncUserUpdates(updatedUser)};
    }
    case 'EQUIP_ITEM': {
      if (!state.currentUser) return state;
      let updatedUser = { ...state.currentUser };
      const { item } = action.payload;
      if (item.category === ItemCategory.AVATAR) {
        updatedUser.avatar = item.asset;
      }
      return {...state, ...syncUserUpdates(updatedUser)};
    }
    case 'SET_NAME': {
        if (!state.currentUser) return state;
        let updatedUser = { ...state.currentUser };
        updatedUser.name = action.payload.name;
        return {...state, ...syncUserUpdates(updatedUser)};
    }
    default:
      return state;
  }
};

// --- CONTEXT ---

interface UserContextType {
  users: User[];
  currentUser: User | null;
  customGoals: CustomGoal[];
  tutorNotes: TutorNote[];
  aiGeneratedPlans: AIGeneratedPlan[];
  xpToNextLevel: number;
  dispatch: React.Dispatch<Action>;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  resetProgress: () => void;
  showToast: (message: string) => void;
  showWelcome: boolean;
  setShowWelcome: React.Dispatch<React.SetStateAction<boolean>>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const getInitialState = (): AppState => {
    try {
        const savedState = localStorage.getItem('eduQuestState');
        if (savedState) {
            const parsedState = JSON.parse(savedState);
            // Quick validation to ensure it's not malformed
            if (parsedState.users && parsedState.currentUser !== undefined) {
                 // Add aiGeneratedPlans if it doesn't exist for backward compatibility
                 if (!parsedState.aiGeneratedPlans) {
                     parsedState.aiGeneratedPlans = [];
                 }
                 return parsedState;
            }
        }
    } catch (error) {
        console.error("Could not load state from localStorage", error);
        localStorage.removeItem('eduQuestState'); // Clear corrupted state
    }
    // Fallback to initial mock data
    return {
        users: JSON.parse(JSON.stringify(USERS)),
        currentUser: null,
        customGoals: MOCK_CUSTOM_GOALS,
        tutorNotes: MOCK_TUTOR_NOTES,
        aiGeneratedPlans: [],
    };
}

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, getInitialState());
  const [toast, setToast] = useState<{message: string, key: number} | null>(null);
  const [showWelcome, setShowWelcome] = useState(false);

  // Effect to save state to localStorage whenever it changes
  useEffect(() => {
    try {
        localStorage.setItem('eduQuestState', JSON.stringify(state));
    } catch (error) {
        console.error("Could not save state to localStorage", error);
    }
  }, [state]);

  const xpToNextLevel = XP_PER_LEVEL;

  const showToast = (message: string) => {
    setToast({ message, key: Date.now() });
    setTimeout(() => setToast(null), 3000);
  };

  const login = async (username: string, password: string): Promise<boolean> => {
    const user = state.users.find(u => u.name === username && u.password === password);
    if (user) {
      let updatedUser = { ...user };
      
      const today = new Date().toISOString().split('T')[0];
      const yesterday = new Date(new Date().setDate(new Date().getDate() - 1)).toISOString().split('T')[0];
      
      // Show welcome modal on very first login
      if(user.role === 'student' && user.lastLoginDate === '2025-01-01') {
          setShowWelcome(true);
      }

      if (updatedUser.lastLoginDate !== today) {
        let newStreak = updatedUser.loginStreak;
        if (updatedUser.lastLoginDate === yesterday) {
            newStreak++;
            showToast(`🔥 ${newStreak} day streak! You earned ${5 + newStreak} bonus gems!`);
        } else {
            newStreak = 1;
            showToast(`Welcome back! You earned 6 bonus gems for starting a new streak!`);
        }
        updatedUser.gems += (5 + newStreak); // 5 base gems + 1 per day of streak
        updatedUser.loginStreak = newStreak;
        updatedUser.lastLoginDate = today;
      }

      dispatch({ type: 'SET_CURRENT_USER', payload: updatedUser });
      return true;
    }
    return false;
  };

  const logout = () => {
    dispatch({ type: 'SET_CURRENT_USER', payload: null });
  };

  const resetProgress = () => {
      localStorage.removeItem('eduQuestState');
      logout();
      showToast('Your progress has been reset.');
  };


  return (
    <UserContext.Provider value={{ ...state, xpToNextLevel, dispatch, login, logout, resetProgress, showToast, showWelcome, setShowWelcome }}>
      {children}
      {toast && (
          <div key={toast.key} className="fixed bottom-20 md:bottom-5 right-5 bg-accent-success text-black px-6 py-3 rounded-lg shadow-lg animate-bounce z-50 font-bold">
              {toast.message}
          </div>
      )}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
