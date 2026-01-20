import React, { useState } from 'react';
import { FileText, Calendar, DollarSign, ExternalLink, CreditCard, FileCheck, AlertTriangle, Home, Building2, Award, Bell, User, Phone, Mail } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { BottomNav } from '../components/ui/BottomNav';
import { useApp } from '../context/AppContext';
import { mockContracts, mockApartments, mockNotifications } from '../data/mockData';
import { formatCurrency } from '../utils/format';
import type { Contract } from '../types';

export function ContractDetailScreen() {
  const { setCurrentScreen } = useApp();
  const [activeTab, setActiveTab] = useState('home');

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  // Get selected contract
  const contractId = localStorage.getItem('selectedContractId') || '1';
  const contract = mockContracts.find(c => c.id === contractId);
  const apartment = mockApartments.find(a => a.id === contract?.apartmentId);

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') setCurrentScreen('customer-home');
    else if (tab === 'apartments') setCurrentScreen('my-apartments');
    else if (tab === 'loyalty') setCurrentScreen('loyalty-dashboard');
    else if (tab === 'notifications') setCurrentScreen('notifications');
    else if (tab === 'account') setCurrentScreen('account');
  };

  if (!contract) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20 flex items-center justify-center">
        <div className="text-center px-6">
          <AlertTriangle className="w-16 h-16 text-amber-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Contract Not Found</h2>
          <Button onClick={() => setCurrentScreen('contracts-list')}>
            Back to Contracts
          </Button>
        </div>
      </div>
    );
  }

  const isTerminatedOrTransferred = contract.status === 'Terminated' || contract.status === 'Transferred';

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <TopBar 
        title="Contract Details" 
        showBack 
        onBack={() => setCurrentScreen('contracts-list')}
      />

      <div className="px-6 py-6 space-y-6">
        {/* Header Card */}
        <Card padding="lg" className="bg-gradient-to-br from-[#00289B]/5 to-white border border-[#00289B]/10">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {contract.projectName}
              </h1>
              <p className="text-lg text-gray-600">
                Unit: <span className="font-semibold text-gray-900">{contract.unitCode}</span>
              </p>
            </div>
            <Badge
              variant={
                contract.status === 'Active' ? 'success' :
                contract.status === 'Terminated' ? 'danger' :
                'default'
              }
              className="text-sm px-3 py-1.5"
            >
              {contract.status}
            </Badge>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-600 mb-1">SPA Number</p>
                <p className="font-semibold text-gray-900">{contract.spaNumber}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">SPA Date</p>
                <p className="font-semibold text-gray-900">
                  {new Date(contract.spaDate).toLocaleDateString('vi-VN')}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Terminated/Transferred Warning */}
        {isTerminatedOrTransferred && (
          <Card padding="md" className="bg-amber-50 border-amber-200">
            <div className="flex gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-amber-900 mb-1">
                  Contract {contract.status}
                </p>
                <p className="text-sm text-amber-800">
                  {contract.status === 'Terminated' 
                    ? contract.terminationReason || 'This contract has been terminated. Some details may be hidden.'
                    : contract.transferReason || 'This contract has been transferred. Please contact support for more information.'
                  }
                </p>
                <div className="mt-3 space-y-1">
                  <a href="tel:1900-1234" className="flex items-center gap-2 text-sm text-[#00289B] hover:underline">
                    <Phone className="w-4 h-4" />
                    <span>1900 1234</span>
                  </a>
                  <a href="mailto:support@capitaland.com" className="flex items-center gap-2 text-sm text-[#00289B] hover:underline">
                    <Mail className="w-4 h-4" />
                    <span>support@capitaland.com</span>
                  </a>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Contract Value */}
        {!isTerminatedOrTransferred && (
          <Card padding="lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#00289B]/10 to-[#00289B]/5 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-[#00289B]" />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Contract Value</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(contract.totalContractValue)}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Key Information */}
        {!isTerminatedOrTransferred && (
          <Card padding="lg">
            <h3 className="font-semibold text-gray-900 mb-4">Key Information</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">Expected Handover Date</p>
                  <p className="font-medium text-gray-900">
                    {new Date(contract.expectedHandoverDate).toLocaleDateString('vi-VN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>

              {contract.actualHandoverDate && (
                <div className="flex items-start gap-3">
                  <FileCheck className="w-5 h-5 text-green-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-1">Actual Handover Date</p>
                    <p className="font-medium text-gray-900">
                      {new Date(contract.actualHandoverDate).toLocaleDateString('vi-VN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              )}

              {apartment && (
                <>
                  <div className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-600 mb-1">Built Area</p>
                      <p className="font-medium text-gray-900">{apartment.builtArea} m²</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-600 mb-1">Usable Area</p>
                      <p className="font-medium text-gray-900">{apartment.usableArea} m²</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </Card>
        )}

        {/* Actions */}
        {!isTerminatedOrTransferred && (
          <Card padding="lg">
            <h3 className="font-semibold text-gray-900 mb-4">Actions</h3>
            <div className="space-y-3">
              <Button
                fullWidth
                variant="secondary"
                icon={<CreditCard className="w-5 h-5" />}
                onClick={() => setCurrentScreen('payment-schedule')}
              >
                View Payment Schedule
              </Button>

              <Button
                fullWidth
                variant="secondary"
                icon={<FileText className="w-5 h-5" />}
                onClick={() => setCurrentScreen('payment-schedule')}
              >
                View Payment Statement
              </Button>

              {contract.signedDocumentUrl && (
                <Button
                  fullWidth
                  variant="secondary"
                  icon={<ExternalLink className="w-5 h-5" />}
                  onClick={() => {
                    // In real app, this would open the Kyta link
                    alert('Opening signed document via Kyta...\n\n' + contract.signedDocumentUrl);
                  }}
                >
                  Open Signed Documents (Kyta)
                </Button>
              )}
            </div>
          </Card>
        )}

        {/* Support Section */}
        <Card padding="md" className="bg-gray-50">
          <p className="text-sm text-gray-600 text-center">
            Need help with your contract?{' '}
            <button 
              className="text-[#00289B] font-semibold hover:underline"
              onClick={() => alert('Opening contact support...')}
            >
              Contact Support
            </button>
          </p>
        </Card>
      </div>

      <BottomNav
        activeId={activeTab}
        onNavigate={handleNavigate}
        items={[
          { id: 'home', icon: <Home className="w-6 h-6" />, label: 'Home' },
          { id: 'apartments', icon: <Building2 className="w-6 h-6" />, label: 'Apartments' },
          { id: 'loyalty', icon: <Award className="w-6 h-6" />, label: 'Loyalty' },
          { id: 'notifications', icon: <Bell className="w-6 h-6" />, label: 'Notifications', badge: unreadCount },
          { id: 'account', icon: <User className="w-6 h-6" />, label: 'Account' }
        ]}
      />
    </div>
  );
}
