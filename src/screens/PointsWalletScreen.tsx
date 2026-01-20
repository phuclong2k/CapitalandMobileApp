import React from 'react';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useApp } from '../context/AppContext';
import { mockPointsTransactions } from '../data/mockData';
import { formatDate } from '../utils/format';

export function PointsWalletScreen() {
  const { user, setCurrentScreen } = useApp();

  const totalEarned = mockPointsTransactions
    .filter(t => t.points > 0)
    .reduce((sum, t) => sum + t.points, 0);
  
  const totalRedeemed = Math.abs(mockPointsTransactions
    .filter(t => t.points < 0)
    .reduce((sum, t) => sum + t.points, 0));

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar 
        title="Points Wallet" 
        showBack 
        onBack={() => setCurrentScreen('loyalty-dashboard')}
      />

      {/* Balance Card */}
      <div className="px-6 py-6">
        <Card padding="none" className="overflow-hidden">
          <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white p-6">
            <div className="flex items-center gap-3 mb-4">
              <Wallet className="w-10 h-10" />
              <div>
                <p className="text-white/80 text-sm">Available Balance</p>
                <h2 className="text-3xl font-bold">{user?.points} Points</h2>
              </div>
            </div>
            <Badge variant="default" className="bg-white/20 text-white border-0">
              No Expiry
            </Badge>
          </div>

          <div className="grid grid-cols-2 divide-x divide-gray-200 bg-white">
            <div className="p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <span className="text-2xl font-bold text-gray-900">{totalEarned}</span>
              </div>
              <p className="text-sm text-gray-600">Total Earned</p>
            </div>
            <div className="p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-1">
                <TrendingDown className="w-4 h-4 text-red-600" />
                <span className="text-2xl font-bold text-gray-900">{totalRedeemed}</span>
              </div>
              <p className="text-sm text-gray-600">Total Redeemed</p>
            </div>
          </div>
        </Card>
      </div>

      {/* How to Earn */}
      <div className="px-6 mb-6">
        <Card padding="md" className="bg-blue-50 border-blue-200">
          <h3 className="font-semibold text-blue-900 mb-3">How to Earn Points</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span>1 point for every 1,000,000 VND spent on properties</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span>Bonus points on your birthday</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span>Complete surveys and feedback forms</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold mt-0.5">•</span>
              <span>Participate in exclusive events</span>
            </li>
          </ul>
        </Card>
      </div>

      {/* Transaction History */}
      <div className="px-6 pb-6">
        <h3 className="font-bold text-gray-900 mb-4">Transaction History</h3>
        <div className="space-y-3">
          {mockPointsTransactions.map((transaction) => (
            <Card key={transaction.id} padding="md">
              <div className="flex items-center justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    transaction.type === 'earn' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {transaction.type === 'earn' ? (
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    ) : (
                      <TrendingDown className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 mb-1">{transaction.source}</p>
                    <p className="text-xs text-gray-500">{formatDate(transaction.date)}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${
                    transaction.points > 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.points > 0 ? '+' : ''}{transaction.points}
                  </p>
                  <p className="text-xs text-gray-500">points</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
