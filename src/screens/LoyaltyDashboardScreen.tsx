import React from 'react';
import { Award, TrendingUp, Gift, ChevronRight, Info } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { mockPointsTransactions } from '../data/mockData';
import { formatCurrency, formatDate } from '../utils/format';

export function LoyaltyDashboardScreen() {
  const { user, setCurrentScreen } = useApp();

  const tierConfig = {
    Silver: { color: 'bg-gray-400', next: 'Gold', threshold: 100000000 },
    Gold: { color: 'bg-amber-500', next: 'Platinum', threshold: 300000000 },
    Platinum: { color: 'bg-blue-500', next: 'Diamond', threshold: 500000000 },
    Diamond: { color: 'bg-purple-600', next: null, threshold: 0 },
  };

  const currentTier = tierConfig[user?.tier || 'Gold'];
  const accumulated = 208000000; // Mock accumulated value
  const progress = currentTier.next ? (accumulated / currentTier.threshold) * 100 : 100;

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar 
        title="Loyalty Program" 
        showBack 
        onBack={() => setCurrentScreen('customer-home')}
      />

      {/* Tier Status Card */}
      <div className="px-6 py-6">
        <Card padding="none" className="overflow-hidden">
          <div className={`${currentTier.color} text-white p-6`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Award className="w-12 h-12" />
                <div>
                  <p className="text-white/80 text-sm">Your Tier</p>
                  <h2 className="text-2xl font-bold">{user?.tier} Member</h2>
                </div>
              </div>
            </div>
            
            {currentTier.next && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/90">{user?.tier}</span>
                  <span className="text-sm text-white/90">{currentTier.next}</span>
                </div>
                <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden mb-2">
                  <div 
                    className="h-full bg-white rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-sm text-white/90">
                  {formatCurrency(currentTier.threshold - accumulated)} more to reach {currentTier.next}
                </p>
              </div>
            )}
          </div>

          <div className="p-6 bg-white">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Accumulated Value</p>
                <p className="text-lg font-bold text-gray-900">{formatCurrency(accumulated)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Available Points</p>
                <p className="text-lg font-bold text-gray-900">{user?.points}</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* How Points Work */}
      <div className="px-6 mb-6">
        <Card padding="md" className="bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1 text-sm text-blue-800">
              <p className="font-medium mb-1">How Points Work</p>
              <p>Earn 1 point for every 1,000,000 VND. Points are converted after apartment handover and can be redeemed for exclusive rewards.</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="px-6 mb-6">
        <div className="grid grid-cols-2 gap-3">
          <Card 
            padding="none"
            onClick={() => setCurrentScreen('points-wallet')}
          >
            <div className="p-4 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div className="font-medium text-gray-900 mb-1">Points Wallet</div>
              <div className="text-xs text-gray-600">View transactions</div>
            </div>
          </Card>

          <Card 
            padding="none"
            onClick={() => setCurrentScreen('rewards-marketplace')}
          >
            <div className="p-4 text-center">
              <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Gift className="w-6 h-6 text-amber-600" />
              </div>
              <div className="font-medium text-gray-900 mb-1">Rewards</div>
              <div className="text-xs text-gray-600">Redeem points</div>
            </div>
          </Card>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="px-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900">Recent Activity</h3>
          <button 
            onClick={() => setCurrentScreen('points-wallet')}
            className="text-sm text-[#2D3648] font-medium flex items-center gap-1"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          {mockPointsTransactions.slice(0, 3).map((transaction) => (
            <Card key={transaction.id} padding="md">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-medium text-gray-900 mb-1">{transaction.source}</p>
                  <p className="text-xs text-gray-500">{formatDate(transaction.date)}</p>
                </div>
                <div className={`text-lg font-bold ${transaction.points > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {transaction.points > 0 ? '+' : ''}{transaction.points}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Tier Benefits */}
      <div className="px-6 mb-6">
        <h3 className="font-bold text-gray-900 mb-4">Your {user?.tier} Benefits</h3>
        <Card padding="md">
          <ul className="space-y-3">
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <div className="w-1.5 h-1.5 bg-[#2D3648] rounded-full mt-1.5 flex-shrink-0" />
              <span>Priority customer service</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <div className="w-1.5 h-1.5 bg-[#2D3648] rounded-full mt-1.5 flex-shrink-0" />
              <span>Exclusive event invitations</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <div className="w-1.5 h-1.5 bg-[#2D3648] rounded-full mt-1.5 flex-shrink-0" />
              <span>Special partner offers and discounts</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <div className="w-1.5 h-1.5 bg-[#2D3648] rounded-full mt-1.5 flex-shrink-0" />
              <span>Birthday bonus points</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
