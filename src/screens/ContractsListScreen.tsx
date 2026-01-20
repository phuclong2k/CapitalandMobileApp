import React, { useState } from 'react';
import { FileText, ChevronRight, AlertCircle, Home, Building2, Award, Bell, User } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { BottomNav } from '../components/ui/BottomNav';
import { EmptyState } from '../components/ui/EmptyState';
import { Skeleton } from '../components/ui/Skeleton';
import { useApp } from '../context/AppContext';
import { mockContracts, mockNotifications } from '../data/mockData';
import type { Contract } from '../types';

type ContractTypeFilter = 'All' | 'SPA' | 'EA' | 'LA';

export function ContractsListScreen() {
  const { setCurrentScreen } = useApp();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [contractTypeFilter, setContractTypeFilter] = useState<ContractTypeFilter>('All');

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') setCurrentScreen('customer-home');
    else if (tab === 'apartments') setCurrentScreen('my-apartments');
    else if (tab === 'loyalty') setCurrentScreen('loyalty-dashboard');
    else if (tab === 'notifications') setCurrentScreen('notifications');
    else if (tab === 'account') setCurrentScreen('account');
  };

  const handleContractClick = (contract: Contract) => {
    localStorage.setItem('selectedContractId', contract.id);
    setCurrentScreen('contract-detail');
  };

  // Filter contracts by type (all contracts are signed)
  const filteredContracts = mockContracts.filter(contract => {
    if (contractTypeFilter === 'All') return true;
    return contract.contractType === contractTypeFilter;
  });

  // Get contract number label based on type
  const getContractNumberLabel = (type: 'SPA' | 'EA' | 'LA') => {
    return `${type} Number`;
  };

  // Get badge variant for contract type
  const getContractTypeBadgeVariant = (type: 'SPA' | 'EA' | 'LA') => {
    switch (type) {
      case 'SPA':
        return 'primary';
      case 'EA':
        return 'info';
      case 'LA':
        return 'warning';
      default:
        return 'default';
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
        <TopBar 
          title="Contracts" 
          showBack 
          onBack={() => setCurrentScreen('customer-home')}
        />
        <div className="px-6 py-6 space-y-4">
          {[1, 2].map((i) => (
            <Card key={i} padding="md">
              <Skeleton className="h-20" />
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Empty state for all contracts
  if (mockContracts.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
        <TopBar 
          title="Contracts" 
          showBack 
          onBack={() => setCurrentScreen('customer-home')}
        />
        <EmptyState
          icon={<FileText className="w-16 h-16" />}
          title="No Signed Contracts"
          description="You don't have any signed contracts at the moment."
        />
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <TopBar 
        title="My Contracts" 
        showBack 
        onBack={() => setCurrentScreen('customer-home')}
      />

      <div className="px-6 py-6">
        {/* Info Banner */}
        <Card padding="md" className="mb-6 bg-blue-50 border-blue-200">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-[#00289B] flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-900">
              View all your signed contracts including SPA (Sale & Purchase Agreement), EA (Earnest Agreement), and LA (Lease Agreement).
            </p>
          </div>
        </Card>

        {/* Contract Type Filter Chips */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setContractTypeFilter('All')}
            className={`px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
              contractTypeFilter === 'All'
                ? 'bg-[#00289B] text-white shadow-md'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setContractTypeFilter('SPA')}
            className={`px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
              contractTypeFilter === 'SPA'
                ? 'bg-[#00289B] text-white shadow-md'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
            }`}
          >
            SPA
          </button>
          <button
            onClick={() => setContractTypeFilter('EA')}
            className={`px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
              contractTypeFilter === 'EA'
                ? 'bg-[#00289B] text-white shadow-md'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
            }`}
          >
            EA
          </button>
          <button
            onClick={() => setContractTypeFilter('LA')}
            className={`px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
              contractTypeFilter === 'LA'
                ? 'bg-[#00289B] text-white shadow-md'
                : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
            }`}
          >
            LA
          </button>
        </div>

        {/* Empty state for filtered results */}
        {filteredContracts.length === 0 && (
          <div className="py-16">
            <EmptyState
              icon={<FileText className="w-12 h-12" />}
              title={`No ${contractTypeFilter} Contracts`}
              description={`You don't have any signed ${contractTypeFilter} contracts at the moment.`}
            />
          </div>
        )}

        {/* Contracts List */}
        {filteredContracts.length > 0 && (
          <div className="space-y-4">
            {filteredContracts.map((contract) => {
              return (
                <Card
                  key={contract.id}
                  padding="none"
                  onClick={() => handleContractClick(contract)}
                  className="hover:shadow-lg transition-shadow duration-200 cursor-pointer overflow-hidden"
                >
                  <div className="p-5">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-gray-900 mb-1.5">
                          {contract.projectName}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Unit: <span className="font-semibold text-gray-900">{contract.unitCode}</span>
                        </p>
                      </div>
                      <div className="flex flex-col gap-2 items-end ml-4">
                        {/* Contract Type Badge */}
                        <Badge
                          variant={getContractTypeBadgeVariant(contract.contractType)}
                          className="font-bold text-xs px-3 py-1"
                        >
                          {contract.contractType}
                        </Badge>
                        {/* Contract Status Badge */}
                        <Badge
                          variant={
                            contract.status === 'Active' ? 'success' :
                            contract.status === 'Terminated' ? 'danger' :
                            'default'
                          }
                          className="text-xs"
                        >
                          {contract.status}
                        </Badge>
                      </div>
                    </div>

                    {/* Contract Info Grid */}
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between text-sm py-2 border-b border-gray-100">
                        <span className="text-gray-600 font-medium">
                          {getContractNumberLabel(contract.contractType)}
                        </span>
                        <span className="font-semibold text-gray-900">{contract.contractNumber}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm py-2 border-b border-gray-100">
                        <span className="text-gray-600 font-medium">Contract Date</span>
                        <span className="font-semibold text-gray-900">
                          {new Date(contract.spaDate).toLocaleDateString('vi-VN', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm py-2">
                        <span className="text-gray-600 font-medium">Expected Handover</span>
                        <span className="font-semibold text-gray-900">
                          {new Date(contract.expectedHandoverDate).toLocaleDateString('vi-VN', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                      <span className="text-sm font-semibold text-[#00289B]">View Contract Details</span>
                      <ChevronRight className="w-5 h-5 text-[#00289B]" />
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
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
