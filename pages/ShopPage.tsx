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
                <Card className="max-w-md">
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
        if (currentUser.gems >= item.price && !currentUser.inventory.includes(item.id)) {
            dispatch({ type: 'BUY_ITEM', payload: { item } });
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-4xl font-extrabold text-white tracking-tight">Shop</h1>
                <div className="flex items-center gap-2 bg-gray-900 px-4 py-2 rounded-full">
                    <span className="text-yellow-400">{Icons.gem}</span>
                    <span className="text-xl font-bold">{currentUser.gems}</span>
                    <span className="text-slate-400">Gems</span>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {SHOP_ITEMS.map((item) => {
                    const isOwned = currentUser.inventory.includes(item.id);
                    const canAfford = currentUser.gems >= item.price;
                    const isReward = item.category === ItemCategory.REWARD;

                    return (
                        <Card key={item.id} className={`flex flex-col text-center items-center ${isReward ? 'border-2 border-yellow-500 bg-yellow-500/10' : ''}`}>
                            <div className="bg-gray-800 w-32 h-32 rounded-lg mb-4 flex items-center justify-center text-6xl">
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
                                    <Button disabled className="w-full bg-green-600">{isReward ? 'Claimed' : 'Owned'}</Button>
                                ) : (
                                    <Button 
                                        onClick={() => handleBuy(item)} 
                                        disabled={!canAfford}
                                        className={`w-full ${isReward ? 'bg-yellow-600 hover:bg-yellow-700' : ''}`}
                                    >
                                        <div className="flex items-center justify-center gap-2">
                                            <span>{isReward ? 'Redeem for ' : ''}{item.price}</span>
                                            <span className="text-yellow-400">{Icons.gem}</span>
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