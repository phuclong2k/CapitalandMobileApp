import React from 'react';
import { Building2, ChevronRight } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useApp } from '../context/AppContext';
import { mockApartments } from '../data/mockData';
import { formatCurrency } from '../utils/format';

export function MyApartmentsScreen() {
  const { setCurrentScreen, setSelectedApartment } = useApp();
  
  const totalValue = mockApartments.reduce((sum, apt) => sum + apt.totalValue, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar 
        title="My Apartments" 
        showBack 
        onBack={() => setCurrentScreen('customer-home')}
      />
      
      {/* Total Summary */}
      <div className="px-6 py-6">
        <Card padding="md" className="bg-gradient-to-br from-[#2D3648] to-[#3d4758] text-white">
          <p className="text-white/70 text-sm mb-1">Total Asset Value</p>
          <h2 className="text-3xl font-bold mb-1">{formatCurrency(totalValue)}</h2>
          <p className="text-white/70 text-sm">{mockApartments.length} properties</p>
        </Card>
      </div>

      {/* Apartments List */}
      <div className="px-6 space-y-4 pb-6">
        {mockApartments.map((apartment) => (
          <Card 
            key={apartment.id}
            padding="none"
            onClick={() => {
              setSelectedApartment(apartment);
              setCurrentScreen('apartment-detail');
            }}
          >
            <div className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <Badge 
                      variant={
                        apartment.status === 'Paying' ? 'warning' :
                        apartment.status === 'Signed' ? 'success' :
                        'danger'
                      }
                      size="sm"
                      className="mb-1"
                    >
                      {apartment.status}
                    </Badge>
                    <h3 className="font-bold text-gray-900">{apartment.projectName}</h3>
                    <p className="text-sm text-gray-600">Unit {apartment.unitCode}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-100">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Total Value</p>
                  <p className="font-semibold text-gray-900">{formatCurrency(apartment.totalValue)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Payment Progress</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-green-500 rounded-full"
                        style={{ width: `${apartment.paymentProgress}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-gray-900">{apartment.paymentProgress}%</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-3 pt-3 border-t border-gray-100">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Built Area</p>
                  <p className="text-sm font-medium text-gray-900">{apartment.builtArea} m²</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">SPA Date</p>
                  <p className="text-sm font-medium text-gray-900">{new Date(apartment.spaDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Handover</p>
                  <p className="text-sm font-medium text-gray-900">{new Date(apartment.expectedHandoverDate).getFullYear()}</p>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
