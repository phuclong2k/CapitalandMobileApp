import React, { useState } from 'react';
import { Gift, ChevronRight, X, Check } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { mockVouchers } from '../data/mockData';

type ModalState = 'closed' | 'confirm' | 'success';

export function RewardsMarketplaceScreen() {
  const { user, setCurrentScreen } = useApp();
  const [modalState, setModalState] = useState<ModalState>('closed');
  const [selectedVoucher, setSelectedVoucher] = useState<typeof mockVouchers[0] | null>(null);

  const handleRedeemClick = (voucher: typeof mockVouchers[0]) => {
    setSelectedVoucher(voucher);
    setModalState('confirm');
  };

  const handleConfirmRedeem = () => {
    setModalState('success');
  };

  const handleCloseModal = () => {
    setModalState('closed');
    setSelectedVoucher(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar 
        title="Rewards Marketplace" 
        showBack 
        onBack={() => setCurrentScreen('loyalty-dashboard')}
      />

      {/* Points Balance */}
      <div className="px-6 py-6">
        <Card padding="md" className="bg-gradient-to-r from-purple-600 to-purple-700 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm mb-1">Available Points</p>
              <h2 className="text-3xl font-bold">{user?.points}</h2>
            </div>
            <Gift className="w-12 h-12 text-white/30" />
          </div>
        </Card>
      </div>

      {/* Categories */}
      <div className="px-6 mb-6">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {['All', 'Dining', 'Wellness', 'Lifestyle', 'Travel'].map((category) => (
            <button
              key={category}
              className="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap bg-white border border-gray-200 text-gray-700 hover:border-[#2D3648] hover:text-[#2D3648] transition-colors"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Rewards Grid */}
      <div className="px-6 pb-6 space-y-4">
        {mockVouchers.map((voucher) => {
          const canAfford = (user?.points || 0) >= voucher.pointsCost;
          
          return (
            <Card key={voucher.id} padding="none">
              <div className="relative h-40 rounded-t-xl overflow-hidden">
                <img 
                  src={voucher.thumbnail}
                  alt={voucher.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3">
                  <Badge variant="default" className="bg-white text-gray-900 font-bold">
                    {voucher.pointsCost} pts
                  </Badge>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-900 mb-1">{voucher.title}</h3>
                <p className="text-sm text-gray-600 mb-1">{voucher.partner}</p>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{voucher.description}</p>
                
                <Button
                  fullWidth
                  size="sm"
                  variant={canAfford ? 'primary' : 'ghost'}
                  disabled={!canAfford}
                  onClick={() => handleRedeemClick(voucher)}
                >
                  {canAfford ? `Redeem for ${voucher.pointsCost} points` : 'Insufficient Points'}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Modal Overlay */}
      {modalState !== 'closed' && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={handleCloseModal}
        >
          <div 
            className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl w-full sm:max-w-md max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Confirmation Modal */}
            {modalState === 'confirm' && selectedVoucher && (
              <div className="p-6 sm:p-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Confirm redemption</h2>
                  <button
                    onClick={handleCloseModal}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <X className="w-6 h-6 text-gray-500" />
                  </button>
                </div>

                {/* Voucher Image */}
                <div className="relative h-48 rounded-2xl overflow-hidden mb-6">
                  <img 
                    src={selectedVoucher.thumbnail}
                    alt={selectedVoucher.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Voucher Details */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{selectedVoucher.title}</h3>
                  <p className="text-sm text-gray-600 mb-4">{selectedVoucher.partner}</p>
                  <p className="text-sm text-gray-700">{selectedVoucher.description}</p>
                </div>

                {/* Points Summary */}
                <div className="bg-gray-50 rounded-2xl p-4 mb-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Points Required</span>
                    <span className="text-lg font-bold text-[#00289B]">{selectedVoucher.pointsCost} pts</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Your Points</span>
                    <span className="text-lg font-bold text-gray-900">{user?.points} pts</span>
                  </div>
                  <div className="h-px bg-gray-200" />
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Points After</span>
                    <span className="text-lg font-bold text-green-600">{(user?.points || 0) - selectedVoucher.pointsCost} pts</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button
                    fullWidth
                    variant="ghost"
                    onClick={handleCloseModal}
                  >
                    Cancel
                  </Button>
                  <Button
                    fullWidth
                    variant="primary"
                    onClick={handleConfirmRedeem}
                  >
                    Confirm
                  </Button>
                </div>
              </div>
            )}

            {/* Success Modal */}
            {modalState === 'success' && selectedVoucher && (
              <div className="p-6 sm:p-8 text-center">
                {/* Success Icon */}
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 text-green-600" />
                </div>

                {/* Success Message */}
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Redeemed successfully!</h2>
                <p className="text-gray-600 mb-6">
                  You've successfully redeemed <strong>{selectedVoucher.title}</strong>. Check your email for the voucher code.
                </p>

                {/* New Balance */}
                <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6">
                  <p className="text-sm text-gray-700 mb-1">New Points Balance</p>
                  <p className="text-3xl font-bold text-green-600">{(user?.points || 0) - selectedVoucher.pointsCost} pts</p>
                </div>

                {/* Action */}
                <Button
                  fullWidth
                  variant="primary"
                  onClick={handleCloseModal}
                >
                  Done
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}