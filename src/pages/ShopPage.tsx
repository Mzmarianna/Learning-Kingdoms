import React from 'react';
import { useUser, SHOP_ITEMS } from '../context/UserContext';
import { ShopItem, ItemCategory } from '../types';
import { Card, Button, Icons } from '../components/common';
import { NavLink } from 'react-router-dom';

export const ShopPage: React.FC = () => {
    const { currentUser, dispatch } = useUser();

    if (!currentUser) return null;

    const isInPenaltyBox = currentUser.penaltyBox?.isActive === true;

    if (isInPenaltyBox) {
        return (
            <div className="flex flex-col items-center justify-center text-center h-full p-4">
                <Card className="max-w-md border-2 border-accent-danger shadow-[0_0_20px_var(--accent-danger)]">
                    <span className="text-8xl mb-4">🔒</span>
                    <h1 className="text-4xl font-extrabold text-white tracking-tight">Shop Locked!</h1>
                    <p className="text-slate-300 mt-2">
                        You're in the Penalty Box. Complete your redemption quest to get back to the fun! 🏆
                    </p>
                    <NavLink to="/">
                        <Button className="mt-6">Go to Dashboard</Button>
                    </NavLink>
                </Card>
            </div>
        )
    }


    const handleBuy = (item: ShopItem) => {
        dispatch({ type: 'BUY_ITEM', payload: { item } });
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center flex-wrap gap-4">
                <h1 className="text-4xl font-extrabold text-white tracking-tight">Shop</h1>
                 <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-primary/50 border border-white/10 px-4 py-2 rounded-full">
                        {Icons.xp}
                        <span className="text-xl font-bold text-accent">{currentUser.xp}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-primary/50 border border-white/10 px-4 py-2 rounded-full">
                        <span className="text-yellow-300 text-lg">💎</span>
                        <span className="text-xl font-bold">{currentUser.gems}</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {SHOP_ITEMS.map((item) => {
                    const isOwned = currentUser.inventory.includes(item.id);
                    const canAfford = item.currency === 'gems'
                        ? currentUser.gems >= item.price
                        : currentUser.xp >= item.price;
                    const isReward = item.category === ItemCategory.REWARD;
                    const isXpItem = item.currency === 'xp';

                    return (
                        <Card key={item.id} className={`flex flex-col text-center items-center transition-all hover:scale-105 ${isReward ? 'border-2 border-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.5)]' : isXpItem ? 'border-2 border-accent shadow-[0_0_20px_var(--accent)]' : 'hover:border-accent'}`}>
                            <div className="bg-primary/50 w-32 h-32 rounded-lg mb-4 flex items-center justify-center text-6xl border border-white/10">
                                {item.category === ItemCategory.AVATAR ? (
                                    <span>{item.asset}</span>
                                ) : (
                                    <span className="font-bold text-yellow-300">{item.asset === 'robux' ? 'R$' : '?'}</span>
                                )}
                            </div>
                            <h3 className="text-xl font-bold">{item.name}</h3>
                            <p className="text-slate-400">{item.category}</p>
                            {item.description && <p className="text-sm text-slate-300 mt-1">{item.description}</p>}
                            
                            <div className="flex-grow"></div>

                            <div className="mt-4 w-full">
                                {isOwned ? (
                                    <Button disabled className="w-full bg-accent-success/80 shadow-none">{isReward ? 'Claimed' : 'Owned'}</Button>
                                ) : (
                                    <Button 
                                        onClick={() => handleBuy(item)} 
                                        disabled={!canAfford}
                                        className={`w-full ${isReward ? 'bg-yellow-500 hover:bg-yellow-600 shadow-none hover:shadow-[0_0_15px_#FACC15]' : ''}`}
                                    >
                                        <div className="flex items-center justify-center gap-2">
                                            <span>{isReward ? 'Redeem for ' : ''}{item.price}</span>
                                            {isXpItem ? Icons.xp : <span className="text-yellow-300 text-lg">💎</span>}
                                        </div>
                                    </Button>
                                )}
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};
